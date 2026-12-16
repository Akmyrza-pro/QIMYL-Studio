import express from "express";
import "dotenv/config";
import { GoogleGenAI } from "@google/genai";
import { fileURLToPath } from "node:url";

const app = express();
const port = Number(process.env.PORT || 3000);
const publicDir = fileURLToPath(new URL("./public/", import.meta.url));
const MODEL = process.env.GEMINI_MODEL || "gemini-3.5-flash-lite";
const VISION_MODEL = process.env.GEMINI_VISION_MODEL || MODEL;
const IMAGE_MODEL = process.env.GEMINI_IMAGE_MODEL || "gemini-3.1-flash-image";
const ai = process.env.GEMINI_API_KEY
  ? new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY })
  : null;

app.disable("x-powered-by");
app.use((req, res, next) => {
  res.setHeader("X-Content-Type-Options", "nosniff");
  res.setHeader("X-Frame-Options", "DENY");
  res.setHeader("Referrer-Policy", "no-referrer");
  next();
});
app.use(express.json({ limit: "8mb" }));
app.use(express.static(publicDir, { extensions: ["html"] }));

// Small in-memory guardrail for a local educational prototype.
const requests = new Map();
app.use("/api", (req, res, next) => {
  const now = Date.now();
  const key = req.ip || req.socket.remoteAddress || "local";
  const bucket = requests.get(key) || { start: now, count: 0 };
  if (now - bucket.start > 60_000) {
    bucket.start = now;
    bucket.count = 0;
  }
  bucket.count += 1;
  requests.set(key, bucket);
  if (bucket.count > 30) {
    return res.status(429).json({ error: "Сұрау тым жиі жіберілді. Бір минуттан кейін қайталап көріңіз." });
  }
  next();
});

function getApiError(error) {
  const status = Number(error?.status || error?.statusCode || error?.response?.status);
  if (status === 400) return [400, "Сұрау пішімі жарамсыз. Хабарламаны қысқартып, қайта жіберіңіз."];
  if (status === 401 || status === 403) return [502, "Gemini API кілтін немесе Google AI Studio рұқсатын тексеріңіз."];
  if (status === 404) return [502, "Модель табылмады. .env файлындағы модель атауын тексеріңіз."];
  if (status === 429) return [429, "Gemini API сұрау шегіне жетті. Біраздан кейін қайталап көріңіз."];
  return [502, "Gemini қызметі қазір жауап бермеді. Кейінірек қайталап көріңіз."];
}

app.post("/api/chat", async (req, res) => {
  if (!ai) {
    return res.status(503).json({ error: ".env файлына GEMINI_API_KEY кілтін енгізіп, серверді қайта іске қосыңыз." });
  }
  const { messages, language } = req.body || {};
  const supportedLanguages = ["kk", "ru", "en"];
  if (!Array.isArray(messages) || messages.length === 0 || !supportedLanguages.includes(language)) {
    return res.status(400).json({ error: "Хабарлама немесе тіл параметрі жарамсыз." });
  }
  const history = messages.slice(-10);
  if (history.some((message) =>
    !message || !["user", "assistant"].includes(message.role) ||
    typeof message.content !== "string" || !message.content.trim() || message.content.length > 3000
  ) || history.at(-1)?.role !== "user") {
    return res.status(400).json({ error: "Соңғы 10 хабарламаның пішімін тексеріңіз. Бір хабарлама 3000 таңбадан аспауы керек." });
  }

  const labels = { kk: ["Пайдаланушы", "Ассистент"], ru: ["Пользователь", "Ассистент"], en: ["User", "Assistant"] };
  const prompt = history.map(({ role, content }) => `${labels[language][role === "user" ? 0 : 1]}: ${content.trim()}`).join("\n\n");
  const languageName = { kk: "қазақ", ru: "орыс", en: "English" }[language];
  const systemInstruction = `Сен виртуалды би қойылымдарын жасауға көмектесетін QIMYL хореографиялық ассистентісің. Тек ${languageName} тілінде жауап бер. Идея генерациясы, хореография, костюм дизайны және сахнадағы бишілердің орналасуы туралы нақты, пайдалы әрі сыпайы кеңес бер. Қажет болса қойылымды кезеңдерге бөліп ұсын. Білмейтін фактілерді ойдан шығарма. Қауіпті қимылдарды немесе бишінің денсаулығына зиян келтіруі мүмкін кеңесті ұсынба. Жеке деректер мен API кілттерін сұрама. Жауапты ықшам әрі түсінікті жаз.`;

  try {
    const interaction = await ai.interactions.create({
      model: MODEL,
      input: prompt,
      system_instruction: systemInstruction,
      store: false
    });
    const reply = interaction.output_text?.trim();
    if (!reply) return res.status(502).json({ error: "Gemini бос жауап қайтарды. Сұрағыңызды басқаша жазып көріңіз." });
    res.json({ reply });
  } catch (error) {
    console.error("Gemini chat error:", error?.status || error?.message || "Unknown API error");
    const [status, message] = getApiError(error);
    res.status(status).json({ error: message });
  }
});

app.post("/api/costume", async (req, res) => {
  if (!ai) return res.status(503).json({ error: ".env файлына GEMINI_API_KEY кілтін енгізіп, серверді қайта іске қосыңыз." });
  const { theme, style, color, language } = req.body || {};
  if ([theme, style, color].some((value) => typeof value !== "string" || !value.trim() || value.length > 120) || !["kk", "ru", "en"].includes(language)) {
    return res.status(400).json({ error: "Костюм тақырыбы, стиль және түс параметрлерін тексеріңіз." });
  }
  const prompt = `Create a high-quality concept art image of a stage costume for a virtual dance performance. Theme: ${theme}. Dance style: ${style}. Main color: ${color}. Show one full-body costume on a simple, neutral studio background. Make the design practical for movement, culturally respectful, and visually clear. No text, no logos, no famous characters. This is a costume design visualization, not a photo of an identifiable person.`;
  try {
    const interaction = await ai.interactions.create({
      model: IMAGE_MODEL,
      input: prompt,
      // Use the current Interactions API image response format. The older
      // response_modalities field causes a 400 with some image model versions.
      response_format: {
        type: "image",
        aspect_ratio: "3:4",
        image_size: "1K"
      },
      // This is a one-shot image request; do not persist it or wait for
      // automatic continuation hops before returning the generated image.
      store: false,
      automatic_continuation: false
    });
    const image = interaction.output_image;
    if (!image?.data) return res.status(502).json({ error: "Сурет қайтарылмады. Басқа тақырыппен қайталап көріңіз." });
    res.json({ image: `data:${image.mime_type || "image/png"};base64,${image.data}` });
  } catch (error) {
    console.error("Gemini image error:", {
      status: error?.status || error?.statusCode || error?.response?.status,
      message: error?.message,
      details: error?.response?.data || error?.error
    });
    const [status, message] = getApiError(error);
    res.status(status).json({ error: message });
  }
});

app.post("/api/recognize", async (req, res) => {
  if (!ai) {
    return res.status(503).json({ error: ".env файлына GEMINI_API_KEY кілтін енгізіп, серверді қайта іске қосыңыз." });
  }

  const { image, language = "kk", mode = "object", targetPose = "" } = req.body || {};
  if (typeof image !== "string" || !image.startsWith("data:image/")) {
    return res.status(400).json({ error: "Камерадан дұрыс сурет алынбады." });
  }

  const match = image.match(/^data:(image\/[a-zA-Z0-9.+-]+);base64,(.+)$/);
  if (!match) return res.status(400).json({ error: "Сурет форматы жарамсыз." });

  const [, mimeType, data] = match;
  const languageName = { kk: "қазақ", ru: "орыс", en: "English" }[language] || "қазақ";
  const prompt = mode === "pose"
    ? `Суретте биші бар болса, оның балет позасын және дене қалпын талда. Жауапты ${languageName} тілінде бер. `
      + 'Арнайы мына классификацияларды ажырат: арабесканың 1-, 2-, 3-, 4-түрі (first/second/third/fourth arabesque), écarté позасы (écarté devant немесе écarté derrière), сондай-ақ қолдың балет позициялары. Қол позицияларын мына анықтамамен салыстыр: 1-позиция — екі қол дененің алдында дөңгеленген, 2-позиция — екі қол екі жаққа ашылған, 3-позиция — бір қол 1-позицияда және екіншісі 2-позицияда, 4-позиция — бір қол жоғарыда және екіншісі жанға ашық, 5-позиция — екі қол бастың үстінде дөңгеленген. '
      + 'Қажет болса plié, lunge, бір аяқта тұру сияқты қосымша қалыпты да ата. '
      + 'Арабесканы анықтағанда тірек аяқты, көтерілген аяқты және қол бағытын салыстыр; қол позициясын негізгі позадан бөлек жаз. '
      + (targetPose ? `Үлгі ретінде таңдалған мақсатты поза: ${targetPose}. Кадрды осы мақсатпен салыстырып, сипаттамада ұқсастық деңгейін және негізгі айырмашылықты жаз. ` : '')
      + 'Тек қысқа әрі нақты JSON қайтар: {"name":"...","description":"...","confidence":"high|medium|low"}. '
      + "Егер кадр бұрышынан нақты түрін ажырату мүмкін болмаса, жақын нұсқаны ойдан қоспай 'Биші/поза анықталмады' деп жаз. Адамның жеке басын анықтауға тырыспа."
    : `Суреттегі негізгі затты немесе нысанды анықта. Жауапты ${languageName} тілінде бер. `
      + 'Тек қысқа әрі нақты JSON қайтар: {"name":"...","description":"...","confidence":"high|medium|low"}. '
      + "Егер зат анық көрінбесе, name мәніне 'Анықталмады' деп жаз.";

  try {
    const response = await ai.models.generateContent({
      model: VISION_MODEL,
      contents: [{ role: "user", parts: [
        { inlineData: { mimeType, data } },
        { text: prompt }
      ] }]
    });
    const raw = response.text?.trim() || "";
    let result;
    try {
      result = JSON.parse(raw.replace(/^```json\s*/i, "").replace(/\s*```$/, ""));
    } catch {
      result = { name: raw || "Анықталмады", description: "Нысанды толық анықтау мүмкін болмады.", confidence: "low" };
    }
    res.json({ result });
  } catch (error) {
    console.error("Gemini recognition error:", error?.status || error?.message || "Unknown API error");
    const [status, message] = getApiError(error);
    res.status(status).json({ error: message });
  }
});

app.listen(port, () => {
  if (!ai) console.warn("GEMINI_API_KEY орнатылмаған. Gemini чат пен сурет генерациясы API кілті енгізілгенше қолжетімсіз.");
  console.log(`QIMYL Studio: http://localhost:${port}`);
});
