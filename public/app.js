const STORE = "qimyl-studio-v1";

const translations = {
  kk: {
    workspace:"ЖҰМЫС КЕҢІСТІГІ", navHome:"Басты бет", navIdea:"Идея генераторы",
    navCostume:"Костюм дизайнері", navStage:"Stage director", myProjects:"МЕНІҢ ЖОБАЛАРЫМ",
    savedLocal:"Жергілікті сақтау", privateData:"Жобаларыңыз осы құрылғыда", choreographer:"Хореограф",
    studio:"Студия", allChangesSaved:"Барлық өзгеріс сақталды", creativeWorkspace:"ШЫҒАРМАШЫЛЫҚ КЕҢІСТІК",
    heroTitle:'Қозғалысқа <em>жан</em><br>бітіріңіз.', heroDesc:"Би қойылымдарын ойлап табыңыз, сахнаны жобалаңыз — өз идеяңызды бір кеңістікте жүзеге асырыңыз.",
    startProject:"Жобаны бастау", moveFeel:"ҚОЗҒАЛЫС · СЕЗІМ · ОЙ", yourTools:"СІЗДІҢ ҚҰРАЛДАРЫҢЫЗ",
    threeWays:"Үш құрал. Бір қойылым.", ideaTitle:"Идея генераторы", ideaDesc:"Тақырып пен көңіл күйден қойылымның тұтас тұжырымдамасын құрыңыз.",
    costumeTitle:"Костюм дизайнері", costumeDesc:"Бидің тақырыбына үйлескен сахналық образдың эскизін жасаңыз.",
    stageTitle:"Stage director", stageDesc:"Бишілерді сахнаға орналастырып, композицияны интерактивті құрыңыз.",
    exploreTool:"Құралды ашу", footerNote:"Би қиялдан басталады.", backHome:"Басты бет",
    creativeAssistant:"Шығармашылық ассистент", ideaIntro:"Бірнеше бастапқы ой беріңіз. Қойылым тұжырымдамасын бірге жинақтайық.",
    themeLabel:"Қойылым тақырыбы", themePlaceholder:"Мысалы: дала желі, еркіндік, тамырлар",
    moodLabel:"Көңіл күйі", moodDramatic:"Драмалық", moodPlayful:"Ойнақы", moodDreamy:"Арманшыл", moodEnergetic:"Қуатты",
    danceStyleLabel:"Би стилі", styleContemporary:"Заманауи би", styleFolk:"Заманауи этно", styleBallet:"Балет", styleFree:"Еркін стиль",
    dancerCount:"Бишілер саны", extraDetails:"Қосымша ойлар", optional:"(міндетті емес)", extraPlaceholder:"Музыка, ұзақтығы немесе ерекше деталь…",
    generateIdea:"✳  Тұжырымдама құрастыру", prototypeHint:"Идея Gemini API арқылы жасалады. Сұраулар серверге жіберіледі.", serverUnavailable:"Серверге қосыла алмадық. Серверді іске қосып, Gemini API кілтін тексеріңіз.",
    generateImage:"Костюм суретін ЖИ арқылы жасау", imageDownload:"Суретті жүктеп алу", imagePrompt:"Сурет дайындалуда…", imageError:"Суретті жасау мүмкін болмады. API кілтін немесе серверді тексеріңіз.",
    resultWaiting:"Сіздің келесі туындыңыз осы жерден басталады.", resultWaitingDesc:"Тақырып пен таңдауларыңызды енгізіп, алғашқы тұжырымдаманы жасаңыз.",
    conceptSketch:"Образ эскизі", costumeIntro:"Қойылымыңыздың мінезін сахналық образға айналдырыңыз.", colorLabel:"Негізгі түс",
    createSketch:"◈  Образды жаңарту", sketchHint:"Костюмді алдын ала қарау және SVG ретінде жүктеп алу мүмкін.",
    stagePreview:"ЭСКИЗ · 01", downloadSvg:"SVG жүктеп алу ↗", lookLabel:"ҚОЙЫЛЫМ ОБРАЗЫ",
    costumeDefault:"Жұмсақ мата, еркін силуэт, қозғалысты айқындайтын детальдар.",
    stageIntro:"Бишілерді сахнаға қойып, композицияның жүрісін жоспарлаңыз.", interactiveStage:"Интерактивті сахна",
    performers:"БИШІЛЕР", reset:"↺ Бастапқы күй", exportLayout:"Экспорттау ↗", audience:"КӨРЕРМЕН ЗАЛЫ", backstage:"САХНАНЫҢ АРТҚЫ ЖАҒЫ",
    clickDrag:"Бишіні ұстап, жылжытыңыз", addDot:"Орнын ауыстырыңыз", composition:"КОМПОЗИЦИЯ",
    composeTogether:"Қозғалысқа орын беріңіз.", composeDesc:"Нүктені сахнаның қалаған бөлігіне апарыңыз. Орналасуы сақталады.",
    formationV:"V-тәрізді", formationLine:"Қатар", formationCircle:"Шеңбер",
    stageTip:"Кеңес: бір бишіні алдыңғы шепке шығарып, фокус нүктесін жасаңыз.",
    projectLabel:"ЖОБА", projectIntro:"Қойылымыңыздың негізгі ақпараты мен құралдарын бір жерден ашыңыз.",
    projectOverview:"ЖОБАҒА ШОЛУ", continueProject:"Жобаны жалғастыру", projectIdeaHint:"Қойылым тұжырымдамасын жасаңыз",
    projectCostumeHint:"Сахналық образды баптаңыз", projectStageHint:"Бишілердің орналасуын жоспарлаңыз",
    profileSettings:"АККАУНТ", profileTitle:"Өз атыңызды енгізіңіз.", yourName:"Аты-жөні", namePlaceholder:"Мысалы: Әсем",
    save:"Сақтау", localProfile:"Профиль осы браузерде сақталады.", helpTitle:"Қалай қолдануға болады?",
    helpBody:"Үш құралдың бірін таңдап, идеяны, костюмді және сахнадағы орналасуды дайындаңыз. Жобалар құрылғыңызда сақталады.",
    gotIt:"Түсінікті", chatWithQimyl:"QIMYL көмекшісі", assistantName:"QIMYL көмекшісі",
    assistantOnline:"Би қойылымы бойынша кеңесші", chatWelcome:"Сәлем! Қойылымыңызға идея, хореография, костюм немесе сахна бойынша көмектесе аламын.",
    chatPromptIdea:"Идея ұсын", chatPromptStage:"Сахна кеңесі", chatPromptCostume:"Костюм кеңесі",
    chatPlaceholder:"Қойылым туралы сұрағыңызды жазыңыз…", chatDemo:"Gemini 3.5 Flash-Lite · сұхбат осы бетте уақытша сақталады",
    ideaHeading:"Қойылым тұжырымдамасы", ideaSummary:"Тақырыбы «{theme}» болатын {dancers} бишіге арналған {style} қойылымы. Көңіл күйі — {mood}.",
    structureLabel:"Қойылым құрылымы", structure:"Кіріспе: қозғалыс пен сахна фокусын қалыптастыру. Өрнек: бишілердің бағыттары мен деңгейін өзгерту. Оргилі: барлық бірліктерді бір композицияға қосу. Қорытынды: соңғы көріністі тұрақтандыру.",
    movementLabel:"Қозғалыс тілі", movement:"Негізгі қозғалысты қысқа, таза ыммен жасаңыз. Бағыт, деңгей және динамика арқылы тақырыпты күшейтіңіз.",
    stageLabel:"Сахна мен музыка", stageIdea:"Әуеннің ырғақтық акценттерімен жарық пен сахнаға шығу сәттерін сәйкестендіріңіз.",
    extraLabel:"Қосымша деталь", saveToProject:"Жобаға сақтау", refresh:"Қайта құрастыру", savedToast:"Жобаға сақталды",
    projectUntitled:"Жаңа қойылым", projectCreated:"Жаңа жоба жасалды", projectSaved:"Жоба сақталды",
    emptyProject:"Әзірге жобалар жоқ — + батырмасын басыңыз.", projectCreatedOn:"Жасалған күні",
    projectTheme:"Қойылым тақырыбы", projectNoTheme:"Тақырыпты идея генераторына енгізіңіз.",
    nameRequired:"Аты-жөнді енгізіңіз.", toastExport:"Файл дайын."
  },
  ru: {
    workspace:"РАБОЧЕЕ ПРОСТРАНСТВО", navHome:"Главная", navIdea:"Генератор идей", navCostume:"Дизайн костюма",
    navStage:"Stage director", myProjects:"МОИ ПРОЕКТЫ", savedLocal:"Локальное хранение", privateData:"Проекты хранятся на устройстве",
    choreographer:"Хореограф", studio:"Студия", allChangesSaved:"Все изменения сохранены", creativeWorkspace:"ТВОРЧЕСКОЕ ПРОСТРАНСТВО",
    heroTitle:'Добавьте <em>душу</em><br>движению.', heroDesc:"Создавайте танцевальные постановки, проектируйте сцену и воплощайте идеи в одном пространстве.",
    startProject:"Начать проект", moveFeel:"ДВИЖЕНИЕ · ЧУВСТВО · ИДЕЯ", yourTools:"ВАШИ ИНСТРУМЕНТЫ",
    threeWays:"Три инструмента. Одна постановка.", ideaTitle:"Генератор идей", ideaDesc:"Сформируйте целую концепцию постановки по теме и настроению.",
    costumeTitle:"Дизайн костюма", costumeDesc:"Создайте эскиз сценического образа в стиле постановки.", stageTitle:"Stage director",
    stageDesc:"Располагайте танцоров на сцене и создавайте композицию.", exploreTool:"Открыть инструмент",
    footerNote:"Танец начинается с фантазии.", backHome:"Главная", creativeAssistant:"Творческий ассистент",
    ideaIntro:"Введите несколько исходных идей. Мы соберём концепцию постановки.", themeLabel:"Тема постановки",
    themePlaceholder:"Например: ветер степей, свобода, корни", moodLabel:"Настроение", moodDramatic:"Драматично",
    moodPlayful:"Игриво", moodDreamy:"Мечтательно", moodEnergetic:"Энергично", danceStyleLabel:"Стиль танца",
    styleContemporary:"Современный танец", styleFolk:"Современное этно", styleBallet:"Балет", styleFree:"Свободный стиль",
    dancerCount:"Количество танцоров", extraDetails:"Дополнительные идеи", optional:"(необязательно)",
    extraPlaceholder:"Музыка, длительность или особая деталь…", generateIdea:"✳  Составить концепцию",
    serverUnavailable:"Не удалось подключиться к серверу. Запустите сервер и проверьте API-ключ Gemini.", generateImage:"Создать эскиз костюма с ИИ", imageDownload:"Скачать изображение", imagePrompt:"Создаём эскиз…", imageError:"Не удалось создать изображение. Проверьте API-ключ или сервер.",
    prototypeHint:"При наличии Gemini API идея создаётся сервером. Также доступен локальный демо-режим.",
    resultWaiting:"Ваша следующая постановка начинается здесь.", resultWaitingDesc:"Введите тему и параметры.",
    conceptSketch:"Эскиз образа", costumeIntro:"Превратите характер постановки в сценический образ.", colorLabel:"Основной цвет",
    createSketch:"◈  Обновить образ", sketchHint:"Предпросмотр костюма доступен с возможностью экспорта SVG.",
    stagePreview:"ЭСКИЗ · 01", downloadSvg:"Скачать SVG ↗", lookLabel:"ОБРАЗ ПОСТАНОВКИ",
    costumeDefault:"Мягкая ткань, свободный силуэт и детали, подчёркивающие движение.",
    stageIntro:"Расставьте танцоров и спланируйте композицию.", interactiveStage:"Интерактивная сцена",
    performers:"ТАНЦОРЫ", reset:"↺ Сбросить", exportLayout:"Экспорт ↗", audience:"ЗРИТЕЛЬНЫЙ ЗАЛ", backstage:"ЗАДНИК",
    clickDrag:"Перетащите танцора", addDot:"Измените позицию", composition:"КОМПОЗИЦИЯ",
    composeTogether:"Добавьте движение в пространство.", composeDesc:"Перетащите точку в нужную часть сцены.",
    formationV:"V-формация", formationLine:"Линия", formationCircle:"Круг",
    stageTip:"Совет: выведите одного танцора вперёд и создайте акцент.",
    projectLabel:"ПРОЕКТ", projectIntro:"Основная информация и инструменты проекта в одном месте.",
    projectOverview:"О ПРОЕКТЕ", continueProject:"Продолжить проект", projectIdeaHint:"Создать концепцию постановки",
    projectCostumeHint:"Настроить сценический образ", projectStageHint:"Спланировать расположение танцоров",
    profileSettings:"АККАУНТ", profileTitle:"Введите своё имя.", yourName:"Имя", namePlaceholder:"Например: Асем",
    save:"Сохранить", localProfile:"Профиль сохраняется в браузере.", helpTitle:"Как пользоваться?",
    helpBody:"Выберите инструмент и подготовьте идею, костюм и расположение танцоров. Проекты сохраняются на устройстве.",
    gotIt:"Понятно", chatWithQimyl:"Помощник QIMYL", assistantName:"Помощник QIMYL",
    assistantOnline:"Консультант по постановкам", chatWelcome:"Здравствуйте! Я могу помочь с идей, хореографией, костюмами и сценой.",
    chatPromptIdea:"Предложить идею", chatPromptStage:"Совет по сцене", chatPromptCostume:"Совет по костюму",
    chatPlaceholder:"Напишите вопрос о постановке…", chatDemo:"Gemini 3.5 Flash-Lite · история чата временно хранится на странице",
    ideaHeading:"Концепция постановки", ideaSummary:"Постановка в стиле «{style}» на тему «{theme}» для {dancers} танцоров. Настроение — {mood}.",
    structureLabel:"Структура постановки", structure:"Вступление: определить фокус сцены. Развитие: менять направления и уровни движений. Кульминация: объединить танцоров в единую композицию. Завершение: стабилизировать финальную позу.",
    movementLabel:"Язык движения", movement:"Используйте короткие точные жесты. Меняйте направление, уровень и динамику.",
    stageLabel:"Сцена и музыка", stageIdea:"Согласуйте выходы и световые акценты с ритмическими акцентами музыки.",
    extraLabel:"Дополнительная деталь", saveToProject:"Сохранить в проект", refresh:"Создать заново",
    savedToast:"Сохранено в проект", projectUntitled:"Новая постановка", projectCreated:"Новый проект создан",
    projectSaved:"Проект сохранён", emptyProject:"Проектов пока нет — нажмите +.", projectCreatedOn:"Дата создания",
    projectTheme:"Тема постановки", projectNoTheme:"Введите тему в генераторе идей.", nameRequired:"Введите имя.",
    toastExport:"Файл готов."
  },
  en: {
    workspace:"WORKSPACE", navHome:"Home", navIdea:"Idea generator", navCostume:"Costume designer", navStage:"Stage director",
    myProjects:"MY PROJECTS", savedLocal:"Local storage", privateData:"Projects stay on this device", choreographer:"Choreographer",
    studio:"Studio", allChangesSaved:"All changes saved", creativeWorkspace:"CREATIVE WORKSPACE",
    heroTitle:'Give movement <em>soul</em>.', heroDesc:"Create dance productions, plan the stage and bring every idea into one workspace.",
    startProject:"Start project", moveFeel:"MOVEMENT · FEELING · IDEA", yourTools:"YOUR TOOLS",
    threeWays:"Three tools. One production.", ideaTitle:"Idea generator", ideaDesc:"Build a complete production concept from a theme and mood.",
    costumeTitle:"Costume designer", costumeDesc:"Design a stage look for the concept of your dance.", stageTitle:"Stage director",
    stageDesc:"Place dancers and create an interactive composition.", exploreTool:"Open tool", footerNote:"Dance begins with imagination.",
    backHome:"Home", creativeAssistant:"Creative assistant", ideaIntro:"Share a few starting ideas and build a production concept.",
    themeLabel:"Production theme", themePlaceholder:"Example: wind of the steppe, freedom, roots", moodLabel:"Mood",
    moodDramatic:"Dramatic", moodPlayful:"Playful", moodDreamy:"Dreamlike", moodEnergetic:"Energetic",
    danceStyleLabel:"Dance style", styleContemporary:"Contemporary", styleFolk:"Contemporary folk", styleBallet:"Ballet", styleFree:"Free style",
    dancerCount:"Number of dancers", extraDetails:"Additional ideas", optional:"(optional)", extraPlaceholder:"Music, duration or a special detail…",
    generateIdea:"✳  Generate concept", prototypeHint:"Ideas are generated with the Gemini API. Requests are sent to the server.", serverUnavailable:"Could not reach the server. Start it and check your Gemini API key.", generateImage:"Generate costume image with AI", imageDownload:"Download image", imagePrompt:"Generating the design…", imageError:"Could not generate the image. Check the API key or server.",
    resultWaiting:"Your next production starts here.", resultWaitingDesc:"Enter a theme and settings to begin.",
    conceptSketch:"Look sketch", costumeIntro:"Turn the character of the production into a stage look.", colorLabel:"Primary color",
    createSketch:"◈  Update look", sketchHint:"Preview the costume and download it as an SVG.",
    stagePreview:"SKETCH · 01", downloadSvg:"Download SVG ↗", lookLabel:"PRODUCTION LOOK",
    costumeDefault:"Soft fabric, a free silhouette and details that emphasise movement.",
    stageIntro:"Place dancers and plan the stage composition.", interactiveStage:"Interactive stage",
    performers:"DANCERS", reset:"↺ Reset", exportLayout:"Export ↗", audience:"AUDIENCE", backstage:"BACK OF STAGE",
    clickDrag:"Drag a dancer", addDot:"Change position", composition:"COMPOSITION",
    composeTogether:"Give movement a place.", composeDesc:"Drag a point to any area of the stage.",
    formationV:"V formation", formationLine:"Line", formationCircle:"Circle",
    stageTip:"Tip: bring one dancer forward to create a focal point.",
    projectLabel:"PROJECT", projectIntro:"Project details and tools in one place.",
    projectOverview:"PROJECT OVERVIEW", continueProject:"Continue project", projectIdeaHint:"Create a production concept",
    projectCostumeHint:"Configure the stage look", projectStageHint:"Plan dancer positions",
    profileSettings:"ACCOUNT", profileTitle:"Enter your name.", yourName:"Name", namePlaceholder:"Example: Asem",
    save:"Save", localProfile:"The profile is stored in this browser.", helpTitle:"How to use",
    helpBody:"Choose a tool to prepare an idea, costume and stage layout. Projects are saved on this device.",
    gotIt:"Got it", chatWithQimyl:"QIMYL assistant", assistantName:"QIMYL assistant",
    assistantOnline:"Production advisor", chatWelcome:"Hello! I can help with ideas, choreography, costumes and stage layout.",
    chatPromptIdea:"Suggest an idea", chatPromptStage:"Stage advice", chatPromptCostume:"Costume advice",
    chatPlaceholder:"Write a question about the production…", chatDemo:"Gemini 3.5 Flash-Lite · chat history stays temporarily on this page",
    ideaHeading:"Production concept", ideaSummary:"A {style} production for {dancers} dancers about “{theme}”. Mood — {mood}.",
    structureLabel:"Production structure", structure:"Opening: establish the stage focus. Development: change levels and directions. Climax: unite dancers in one composition. Ending: hold a clear final image.",
    movementLabel:"Movement language", movement:"Use precise, concise gestures. Change direction, level and energy to reinforce the theme.",
    stageLabel:"Stage and music", stageIdea:"Match entrances, exits and lighting accents with the rhythmic accents of the music.",
    extraLabel:"Extra detail", saveToProject:"Save to project", refresh:"Regenerate",
    savedToast:"Saved to project", projectUntitled:"New production", projectCreated:"New project created",
    projectSaved:"Project saved", emptyProject:"No projects yet — press +.", projectCreatedOn:"Created",
    projectTheme:"Production theme", projectNoTheme:"Enter a theme in the idea generator.", nameRequired:"Enter a name.",
    toastExport:"File ready."
  }
};

let lang = localStorage.getItem("qimyl-lang") || "kk";
let currentProject = null;
let selectedColor = "#c8aa8a";
let toastTimer;
let chatHistory = [];

function t(key) {
  return translations[lang]?.[key] || translations.en[key] || key;
}

function safe(value) {
  return String(value ?? "").replace(/[&<>"']/g, char => ({
    "&":"&amp;", "<":"&lt;", ">":"&gt;", '"':"&quot;", "'":"&#39;"
  })[char]);
}

function projectData() {
  try {
    return JSON.parse(localStorage.getItem(STORE)) || { projects:[], profile:"Әсем", stage:{} };
  } catch {
    return { projects:[], profile:"Әсем", stage:{} };
  }
}

function persist(data) {
  localStorage.setItem(STORE, JSON.stringify(data));
}

function toast(message) {
  const element = document.querySelector("#toast");
  element.textContent = message;
  element.classList.add("show");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => element.classList.remove("show"), 2300);
}

function applyLanguage() {
  document.documentElement.lang = lang;
  document.querySelectorAll("[data-i18n]").forEach(element => {
    const value = t(element.dataset.i18n);
    element.dataset.html !== undefined ? element.innerHTML = value : element.textContent = value;
  });
  document.querySelectorAll("[data-placeholder]").forEach(element => {
    element.placeholder = t(element.dataset.placeholder);
  });
  document.querySelectorAll(".lang").forEach(button => {
    button.classList.toggle("active", button.dataset.lang === lang);
  });
  renderProjectList();
}

function goto(name) {
  const target = document.querySelector(`#view-${name}`);
  if (!target) return;
  document.querySelectorAll(".view").forEach(view => view.classList.toggle("active", view === target));
  document.querySelectorAll(".nav-link").forEach(link => link.classList.toggle("active", link.dataset.view === name));
  document.querySelector("#crumbCurrent").textContent =
    name === "project" ? document.querySelector("#projectTitle").textContent :
    name === "motion" ? "Қозғалыс камерасы" :
    t({ home:"navHome", ideas:"navIdea", costume:"navCostume", stage:"navStage" }[name]);
  document.querySelector("#sidebar").classList.remove("open");
  window.scrollTo({ top:0, behavior:"smooth" });
}

function renderProjectList() {
  const data = projectData();
  const list = document.querySelector("#projectList");
  if (!data.projects.length) {
    list.innerHTML = `<p class="empty-projects">${safe(t("emptyProject"))}</p>`;
    return;
  }
  list.innerHTML = data.projects.slice(0, 8).map(project =>
    `<button class="saved-project" data-project="${safe(project.id)}"><span class="project-mark"></span><span>${safe(project.name)}</span></button>`
  ).join("");
  list.querySelectorAll("[data-project]").forEach(button => {
    button.addEventListener("click", () => openProject(button.dataset.project));
  });
}

function createProject() {
  const data = projectData();
  const project = { id:"p" + Date.now(), name:t("projectUntitled"), created:new Date().toISOString(), theme:"", concept:null };
  data.projects.unshift(project);
  persist(data);
  renderProjectList();
  openProject(project.id);
  toast(t("projectCreated"));
}

function openProject(id) {
  const project = projectData().projects.find(item => item.id === id);
  if (!project) return;
  currentProject = id;
  document.querySelector("#projectTitle").textContent = project.name;
  const date = new Intl.DateTimeFormat(
    lang === "kk" ? "kk-KZ" : lang === "ru" ? "ru-RU" : "en-US",
    { year:"numeric", month:"long", day:"numeric" }
  ).format(new Date(project.created));
  document.querySelector("#projectDetail").innerHTML = `
    <h2>${safe(project.name)}</h2>
    <div class="project-meta"><span>${safe(t("projectCreatedOn"))}</span>${safe(date)}</div>
    <div class="project-meta"><span>${safe(t("projectTheme"))}</span>${safe(project.theme || t("projectNoTheme"))}</div>`;
  goto("project");
}

function saveConcept(concept) {
  const data = projectData();
  let project = data.projects.find(item => item.id === currentProject);
  if (!project) {
    project = { id:"p" + Date.now(), name:t("projectUntitled"), created:new Date().toISOString() };
    data.projects.unshift(project);
    currentProject = project.id;
  }
  project.theme = concept.theme;
  project.concept = concept;
  if (!project.name || project.name === t("projectUntitled")) {
    project.name = concept.theme.slice(0, 38);
  }
  persist(data);
  renderProjectList();
  toast(t("savedToast"));
}

async function generateIdea(theme, dancers, style, mood, extra) {
  const prompt = `Create a short virtual dance production concept in ${lang === "ru" ? "Russian" : lang === "en" ? "English" : "Kazakh"}.
Theme: ${theme}. Dance style: ${style}. Mood: ${mood}. Dancers: ${dancers}. Extra: ${extra || "none"}.
Include title, structure, movement language, stage and costume ideas.`;
  const demoIdea = () => {
    if (lang === "ru") return `Концепция «${theme}»\n\nПостановка для ${dancers} танцоров в стиле «${style}» и настроении «${mood}». Начните с короткого сольного вступления, затем постепенно объедините танцоров в общую композицию.\n\nДвижение: используйте контраст между плавными жестами и чёткими акцентами. Сцену можно оформить мягким боковым светом, а костюмы — выдержать в единой цветовой гамме. ${extra ? `Дополнительная идея: ${extra}` : ""}`;
    if (lang === "en") return `“${theme}” — a dance concept\n\nA piece for ${dancers} dancers in a ${mood.toLowerCase()} mood, using ${style}. Open with a brief solo, then bring the dancers together in a shared formation.\n\nMovement: contrast flowing gestures with clear accents. Use soft side lighting and costumes in a coordinated palette. ${extra ? `Additional idea: ${extra}` : ""}`;
    return `«${theme}» қойылым тұжырымдамасы\n\n${dancers} бишіге арналған, «${style}» стиліндегі «${mood}» қойылымы. Қысқа жеке биден бастап, бишілерді біртіндеп ортақ композицияға біріктіріңіз.\n\nҚимыл тілі: баяу, жұмсақ қимылдарды анық екпіндермен алмастырыңыз. Сахнаға бүйірден жұмсақ жарық түсіріп, костюмдердің түсін үйлестіріңіз. ${extra ? `Қосымша ой: ${extra}` : ""}`;
  };
  try {
    const response = await fetch("/api/chat", {
      method:"POST",
      headers:{ "Content-Type":"application/json" },
      body:JSON.stringify({ messages:[{ role:"user", content:prompt }], language:lang })
    });
    // GitHub Pages serves the static app but has no /api/chat route.
    // Use the built-in demo instead of surfacing Safari's JSON parse error.
    if (!response.headers.get("content-type")?.includes("application/json")) return demoIdea();
    const data = await response.json();
    if (response.status === 404 || response.status === 405) return demoIdea();
    if (!response.ok) throw new Error(data.error || "Gemini request failed.");
    if (!data.reply) throw new Error("Gemini returned an empty response.");
    return data.reply;
  } catch (error) {
    if (error instanceof TypeError || error instanceof SyntaxError) return demoIdea();
    throw error;
  }
}
document.querySelectorAll("[data-go]").forEach(button => {
  button.addEventListener("click", () => goto(button.dataset.go));
});
document.querySelectorAll(".nav-link").forEach(link => {
  link.addEventListener("click", event => {
    event.preventDefault();
    goto(link.dataset.view);
  });
});
document.querySelectorAll(".lang").forEach(button => {
  button.addEventListener("click", () => {
    lang = button.dataset.lang;
    localStorage.setItem("qimyl-lang", lang);
    applyLanguage();
  });
});

document.querySelector("#newProject").addEventListener("click", createProject);
document.querySelector("#mobileMenu").addEventListener("click", () => {
  document.querySelector("#sidebar").classList.toggle("open");
});
document.querySelector("#helpButton").addEventListener("click", () => document.querySelector("#helpDialog").showModal());
document.querySelector("#profileButton").addEventListener("click", () => {
  const profile = projectData();
  document.querySelector("#profileInput").value = profile.profile || "";
  document.querySelector("#profileDialog").showModal();
});
document.querySelector("#saveProfile").addEventListener("click", () => {
  const name = document.querySelector("#profileInput").value.trim();
  if (!name) {
    document.querySelector("#profileInput").focus();
    return;
  }
  const data = projectData();
  data.profile = name;
  persist(data);
  document.querySelector("#profileName").textContent = name;
  document.querySelector("#profileDialog").close();
  toast(t("projectSaved"));
});

document.querySelector("#ideaDancers").addEventListener("input", event => {
  document.querySelector("#dancerCountValue").textContent = event.target.value;
});

async function composeIdea() {
  const theme = document.querySelector("#ideaTheme").value.trim();
  if (!theme) {
    document.querySelector("#ideaTheme").focus();
    return;
  }
  const dancers = document.querySelector("#ideaDancers").value;
  const style = document.querySelector("#ideaStyle").selectedOptions[0].textContent;
  const mood = document.querySelector("#ideaMood").selectedOptions[0].textContent;
  const extra = document.querySelector("#ideaExtra").value.trim();
  const concept = { theme, dancers, style, mood, extra };
  const submit = document.querySelector("#ideaForm button[type='submit']");
  submit.disabled = true;

  let aiText;
  try {
    aiText = await generateIdea(theme, dancers, style, mood, extra);
  } catch (error) {
    submit.disabled = false;
    toast(error.message || t("serverUnavailable"));
    return;
  }
  document.querySelector("#ideaResult").innerHTML = `
    <div class="generated-result">
      <span class="result-tag">✳ &nbsp; ${safe(t("ideaHeading").toUpperCase())}</span>
      <h2>${safe(theme)}</h2>
      <p>${safe(aiText).replace(/\n/g,"<br>")}</p>
      <div class="result-actions">
        <button class="button button-primary" id="saveIdea">${safe(t("saveToProject"))} ↗</button>
        <button class="subtle-button" id="refreshIdea">${safe(t("refresh"))}</button>
      </div>
    </div>`;
  submit.disabled = false;
  document.querySelector("#saveIdea").addEventListener("click", () => saveConcept(concept));
  document.querySelector("#refreshIdea").addEventListener("click", composeIdea);
}

document.querySelector("#ideaForm").addEventListener("submit", event => {
  event.preventDefault();
  composeIdea();
});

const colorNames = {
  "#c8aa8a":"Құм", "#d2b6a0":"Қызғылт беж", "#b89f86":"Жұмсақ тау",
  "#c69a76":"Күрең", "#9c7b61":"Қоңыр беж", "#eee7dc":"Ақ сүйек"
};

document.querySelectorAll(".swatch").forEach(button => {
  button.addEventListener("click", () => {
    selectedColor = button.dataset.color;
    document.querySelectorAll(".swatch").forEach(item => item.classList.toggle("selected", item === button));
    updateCostume();
  });
});

function updateCostume() {
  const svg = document.querySelector("#costumeSvg");
  svg.querySelectorAll("stop").forEach((stop, index) => {
    stop.setAttribute("stop-color", index ? selectedColor : mix(selectedColor, "#ffffff", 0.44));
  });
  const garment = svg.querySelector("path[fill='url(#garment)']");
  if (garment) garment.setAttribute("fill", "url(#garment)");
  const kazakhSvg = document.querySelector(".kazakh-outfit svg");
  const kazakhPaths = kazakhSvg ? [...kazakhSvg.querySelectorAll("path")] : [];
  if (kazakhPaths[0]) kazakhPaths[0].setAttribute("fill", selectedColor);
  if (kazakhPaths[1]) kazakhPaths[1].setAttribute("stroke", mix(selectedColor, "#000000", 0.28));
  if (kazakhPaths[2]) kazakhPaths[2].setAttribute("fill", mix(selectedColor, "#ffffff", 0.22));
  if (kazakhPaths[4]) kazakhPaths[4].setAttribute("fill", mix(selectedColor, "#ffffff", 0.44));
  if (kazakhPaths[5]) kazakhPaths[5].setAttribute("fill", selectedColor);
  if (kazakhPaths[6]) kazakhPaths[6].setAttribute("stroke", mix(selectedColor, "#000000", 0.28));
  document.querySelector("#costumeDescription").textContent =
    `${colorNames[selectedColor] || "Беж"} түс екі киімнің де негізгі реңкіне қолданылды.`;
}

function mix(hex, white, ratio) {
  const source = [1,3,5].map(index => parseInt(hex.slice(index, index + 2), 16));
  return "#" + source.map((value, index) =>
    Math.round(value * (1 - ratio) + 255 * ratio).toString(16).padStart(2, "0")
  ).join("");
}

document.querySelector("#costumeForm").addEventListener("submit", event => {
  event.preventDefault();
  updateCostume();
  toast(t("projectSaved"));
});
document.querySelector("#costumeStyle").addEventListener("change", updateCostume);
document.querySelector("#downloadCostume").addEventListener("click", () => {
  const source = new XMLSerializer().serializeToString(document.querySelector("#costumeSvg"));
  download("qimyl-kostyum.svg", source, "image/svg+xml");
});

const formations = {
  v:[[50,18],[36,36],[64,36],[24,54],[50,54],[76,54],[37,74],[63,74]],
  line:[[16,50],[28,50],[40,50],[52,50],[64,50],[76,50],[88,50],[50,66]],
  circle:[[50,18],[72,28],[82,50],[72,72],[50,82],[28,72],[18,50],[28,28]]
};

function drawStage(count, formation = "v") {
  const board = document.querySelector("#stageBoard");
  board.querySelectorAll(".dancer-dot").forEach(dot => dot.remove());
  for (let index = 0; index < count; index++) {
    const [x, y] = formations[formation][index % formations[formation].length];
    const dot = document.createElement("button");
    dot.type = "button";
    dot.className = "dancer-dot";
    dot.textContent = String(index + 1).padStart(2, "0");
    dot.style.left = x + "%";
    dot.style.top = y + "%";
    dot.style.transform = "translate(-50%, -50%)";
    dot.addEventListener("pointerdown", event => {
      event.preventDefault();
      dot.setPointerCapture(event.pointerId);
      dot.dataset.dragging = "true";
    });
    dot.addEventListener("pointermove", event => {
      if (dot.dataset.dragging !== "true") return;
      const rect = board.getBoundingClientRect();
      dot.style.left = Math.max(6, Math.min(94, (event.clientX - rect.left) / rect.width * 100)) + "%";
      dot.style.top = Math.max(9, Math.min(91, (event.clientY - rect.top) / rect.height * 100)) + "%";
    });
    dot.addEventListener("pointerup", () => dot.dataset.dragging = "false");
    board.append(dot);
  }
}

document.querySelector("#stageCount").addEventListener("change", event => {
  drawStage(Number(event.target.value), document.querySelector(".formation-btn.selected").dataset.formation);
});
document.querySelectorAll(".formation-btn").forEach(button => {
  button.addEventListener("click", () => {
    document.querySelectorAll(".formation-btn").forEach(item => item.classList.toggle("selected", item === button));
    drawStage(Number(document.querySelector("#stageCount").value), button.dataset.formation);
  });
});
document.querySelector("#resetStage").addEventListener("click", () => {
  drawStage(Number(document.querySelector("#stageCount").value), "v");
  document.querySelectorAll(".formation-btn").forEach(button => {
    button.classList.toggle("selected", button.dataset.formation === "v");
  });
  toast(t("projectSaved"));
});
document.querySelector("#downloadStage").addEventListener("click", () => {
  const dots = [...document.querySelectorAll(".dancer-dot")].map((dot, index) => {
    const x = parseFloat(dot.style.left) * 10;
    const y = parseFloat(dot.style.top) * 7;
    return `<circle cx="${x}" cy="${y}" r="15" fill="#d2fc75"/><text x="${x}" y="${y + 4}" text-anchor="middle" font-size="9" fill="#222">${index + 1}</text>`;
  }).join("");
  download("qimyl-stage-layout.svg", `<svg xmlns="http://www.w3.org/2000/svg" width="1000" height="700" viewBox="0 0 1000 700"><rect width="1000" height="700" rx="160" fill="#282920" stroke="#9a9a78" stroke-width="3"/>${dots}</svg>`, "image/svg+xml");
});

function download(name, data, type) {
  const link = document.createElement("a");
  link.href = URL.createObjectURL(new Blob([data], { type }));
  link.download = name;
  link.click();
  setTimeout(() => URL.revokeObjectURL(link.href), 500);
  toast(t("toastExport"));
}

function demoChatReply(text) {
  const lowered = text.toLocaleLowerCase();
  if (lang === "ru") {
    if (/костюм|одежд|цвет/.test(lowered)) return `Демо-ответ (Gemini-сервер не подключён). Для темы «${text}» выберите лёгкую, эластичную ткань и единый цветовой акцент. Проверьте, чтобы костюм не ограничивал движения, а детали были надёжно закреплены.`;
    if (/сцен|расстанов|формац|построен/.test(lowered)) return `Демо-ответ (Gemini-сервер не подключён). Для темы «${text}» начните с простой симметричной расстановки, затем постепенно раскройте её диагоналями и перемещением групп. Оставьте свободный центр для главного момента.`;
    return `Демо-ответ (Gemini-сервер не подключён). Для темы «${text}» попробуйте построить номер из трёх частей: короткое вступление, развитие с изменением темпа и выразительный финал. Сочетайте движения в унисон с короткими сольными эпизодами и оставьте паузы для акцентов.`;
  }
  if (lang === "en") {
    if (/costume|clothes|color/.test(lowered)) return `Demo reply (Gemini server is not connected). For “${text}”, choose lightweight stretch fabric and one clear color accent. Make sure the outfit allows full movement and that all decorations are secure.`;
    if (/stage|formation|spacing/.test(lowered)) return `Demo reply (Gemini server is not connected). For “${text}”, begin with a simple symmetrical formation, then open it into diagonals and moving groups. Keep the center clear for the main moment.`;
    return `Demo reply (Gemini server is not connected). For “${text}”, shape the piece in three parts: a brief opening, a build with changing pace, and a clear ending. Mix unison movement with short solo moments, and leave pauses for emphasis.`;
  }
  if (/костюм|киім|түсі|түс/.test(lowered)) return `Демо жауап (Gemini сервері қосылмаған). «${text}» тақырыбына жеңіл, созылмалы мата мен бір негізгі түс таңдаңыз. Киім қимылға кедергі келтірмесін, әшекейлері мықтап бекітілсін.`;
  if (/сахна|орналас|құрам|формац/.test(lowered)) return `Демо жауап (Gemini сервері қосылмаған). «${text}» үшін бишілерді әуелі симметриялы орналастырып, кейін диагональ мен топтардың қозғалысы арқылы сахнаны ашыңыз. Негізгі сәтке сахнаның ортасын бос қалдырыңыз.`;
  return `Демо жауап (Gemini сервері қосылмаған). «${text}» тақырыбындағы биді үш бөлімге құрыңыз: қысқа кіріспе, қарқыны өзгеретін даму және есте қаларлық аяқталу. Бір ырғақтағы топтық қимылды шағын жеке эпизодтармен алмастырып, маңызды тұстарда кідіріс жасаңыз.`;
}

async function sendChat(text, kind) {
  const messages = document.querySelector("#chatMessages");
  messages.querySelector(".chat-prompts")?.remove();
  const user = document.createElement("div");
  user.className = "chat-message user-message";
  user.textContent = text;
  messages.append(user);

  const assistant = document.createElement("div");
  assistant.className = "chat-message assistant-message";
  assistant.textContent = lang === "en" ? "Preparing an answer…" : lang === "ru" ? "Готовлю ответ…" : "Жауап дайындалуда…";
  messages.append(assistant);

  chatHistory.push({ role:"user", content:text });
  let reply = null;
  try {
    const response = await fetch("/api/chat", {
      method:"POST",
      headers:{ "Content-Type":"application/json" },
      body:JSON.stringify({ messages:chatHistory.slice(-10), language:lang })
    });
    // GitHub Pages has no API route, so answer locally instead of showing a server error.
    if (!response.headers.get("content-type")?.includes("application/json") || response.status === 404 || response.status === 405) {
      reply = demoChatReply(text);
    } else {
      const data = await response.json();
      reply = response.ok && data.reply ? data.reply : demoChatReply(text);
    }
  } catch {
    reply = demoChatReply(text);
  }
  chatHistory.push({ role:"assistant", content:reply });
  assistant.textContent = reply;
  messages.scrollTop = messages.scrollHeight;
}
document.querySelector("#chatLauncher").addEventListener("click", () => {
  const panel = document.querySelector("#chatPanel");
  panel.hidden = !panel.hidden;
  if (!panel.hidden) document.querySelector("#chatInput").focus();
});
document.querySelector("#closeChat").addEventListener("click", () => document.querySelector("#chatPanel").hidden = true);
document.querySelectorAll("[data-prompt]").forEach(button => {
  button.addEventListener("click", () => sendChat(button.textContent.trim(), button.dataset.prompt));
});
document.querySelector("#chatForm").addEventListener("submit", event => {
  event.preventDefault();
  const input = document.querySelector("#chatInput");
  const value = input.value.trim();
  if (!value) return;
  input.value = "";
  sendChat(value);
});

const costumeForm = document.querySelector("#costumeForm");
const costumeImageButton = document.createElement("button");
costumeImageButton.type = "button";
costumeImageButton.className = "button costume-image-button";
costumeImageButton.id = "generateCostumeImage";
costumeImageButton.dataset.i18n = "generateImage";
costumeImageButton.textContent = t("generateImage");
costumeForm.append(costumeImageButton);
const costumeScene = document.querySelector(".costume-scene");
const outfitGrid = document.querySelector(".outfit-grid");
const costumeImage = document.createElement("img");
costumeImage.id = "generatedCostumeImage";
costumeImage.alt = t("costumeTitle");
costumeImage.hidden = true;
costumeImage.style.cssText = "position:relative;z-index:1;max-width:90%;max-height:320px;object-fit:contain;border-radius:4px";
costumeScene.insertBefore(costumeImage, costumeScene.querySelector(".look-label"));
const costumeImageDownload = document.createElement("button");
costumeImageDownload.type = "button";
costumeImageDownload.className = "subtle-button";
costumeImageDownload.dataset.i18n = "imageDownload";
costumeImageDownload.textContent = t("imageDownload");
costumeImageDownload.hidden = true;
document.querySelector(".preview-top").insertBefore(costumeImageDownload, document.querySelector("#downloadCostume"));
costumeImageDownload.addEventListener("click", () => {
  const link = document.createElement("a");
  link.href = costumeImage.src;
  link.download = costumeImage.src.startsWith("data:image/svg")
    ? "qimyl-costume-concept.svg"
    : "qimyl-costume-concept.png";
  link.click();
});

function showCostumeImage(source) {
  costumeImage.src = source;
  costumeImage.hidden = false;
  costumeImageDownload.hidden = false;
  outfitGrid.hidden = true;
  document.querySelector("#costumeSvg").hidden = true;
}

function showLocalCostumeFallback() {
  const svg = document.querySelector("#costumeSvg").cloneNode(true);
  svg.setAttribute("xmlns", "http://www.w3.org/2000/svg");
  const source = new XMLSerializer().serializeToString(svg);
  showCostumeImage(`data:image/svg+xml;charset=utf-8,${encodeURIComponent(source)}`);
}

costumeImageButton.addEventListener("click", async () => {
  const theme = document.querySelector("#costumeTheme").value.trim();
  const style = document.querySelector("#costumeStyle").selectedOptions[0].textContent;
  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), 120000);
  costumeImageButton.disabled = true;
  costumeImageButton.textContent = t("imagePrompt");
  try {
    const response = await fetch("/api/costume", {
      method:"POST",
      headers:{ "Content-Type":"application/json" },
      body:JSON.stringify({ theme:theme || t("costumeTitle"), style, color:selectedColor, language:lang }),
      signal: controller.signal
    });
    const data = await response.json().catch(() => ({}));
    if (!response.ok || !data.image) {
      const error = new Error(data.error || t("imageError"));
      error.status = response.status;
      throw error;
    }
    showCostumeImage(data.image);
  } catch (error) {
    showLocalCostumeFallback();
    toast(error.status === 429
      ? "Gemini лимиті біткендіктен, жергілікті эскиз көрсетілді."
      : (error.name === "AbortError" ? t("imageError") : (error.message || t("imageError"))));
  } finally {
    clearTimeout(timeout);
    costumeImageButton.disabled = false;
    costumeImageButton.textContent = t("generateImage");
  }
});

applyLanguage();
updateCostume();
drawStage(6);
document.querySelector("#profileName").textContent = projectData().profile || "Әсем";

// Motion-triggered camera and Gemini vision prototype.
function injectMotionVisionTool() {
  const style = document.createElement("style");
  style.textContent = `
    .motion-layout{display:grid;grid-template-columns:minmax(280px,1fr) 320px;gap:14px}
    .motion-camera{padding:14px;background:#201f1b;min-height:470px}
    .motion-video-wrap{position:relative;min-height:390px;display:grid;place-items:center;overflow:hidden;border:1px solid #4b493b;border-radius:6px;background:#151513}
    .motion-video-wrap video,.motion-video-wrap img{width:100%;height:390px;object-fit:cover}
    .motion-video-wrap canvas{position:absolute;inset:0;width:100%;height:100%;pointer-events:none}
    .motion-video-wrap video{transform:scaleX(-1)}
    .motion-placeholder{padding:30px;text-align:center;color:#aaa99f;font-size:11px;line-height:1.7}
    .motion-placeholder b{display:block;color:#d2fc75;font-size:30px;margin-bottom:12px}
    .motion-status{position:absolute;left:12px;right:12px;bottom:12px;padding:9px 11px;border-radius:4px;background:#111d;color:#eee;font-size:10px}
    .motion-target{display:flex;align-items:center;gap:8px;margin-top:12px;color:#81766b;font-size:10px}
    .motion-target select{flex:1;border:1px solid #d8cbbd;border-radius:4px;background:#fffdf9;color:#554234;padding:8px;font-size:10px}
    .motion-controls{display:flex;gap:8px;flex-wrap:wrap;margin-top:12px}
    .motion-controls .button{flex:1;min-width:150px}
    .motion-side{padding:19px}
    .motion-side h3{font:500 21px/1.3 var(--display);margin:12px 0 9px}
    .motion-side p{font-size:10px;line-height:1.7;color:#81766b}
    .motion-result{margin-top:18px;padding:14px;border:1px solid #ddd0c2;border-radius:5px;background:#fffaf4;min-height:115px}
    .motion-result small{display:block;color:#a77d56;font-size:8px;letter-spacing:1.3px;text-transform:uppercase;margin-bottom:8px}
    .motion-result h2{font:600 21px var(--display);margin:0 0 5px;color:#554234}
    .motion-result p{margin:0;color:#81766b;font-size:10px;line-height:1.6}
    @media(max-width:760px){.motion-layout{grid-template-columns:1fr}.motion-camera{min-height:0}.motion-video-wrap{min-height:310px}.motion-video-wrap video{height:310px}}
  `;
  document.head.append(style);

  const nav = document.querySelector(".main-nav");
  const navLink = document.createElement("a");
  navLink.className = "nav-link";
  navLink.href = "#motion";
  navLink.dataset.view = "motion";
  navLink.innerHTML = '<span class="nav-icon">◉</span><span data-motion-label>Камера AI</span>';
  nav.append(navLink);
  navLink.addEventListener("click", event => { event.preventDefault(); goto("motion"); });

  const homeGrid = document.querySelector("#view-home .feature-grid");
  const card = document.createElement("article");
  card.className = "feature-card stage-card";
  card.innerHTML = '<div class="card-top"><span class="tool-number">04 / VISION</span><span class="card-icon">◉</span></div><h3>Қозғалыс камерасы</h3><p>Телефонды сілкісеңіз, камера ашылады. Көрсеткен затыңызды Gemini танып береді.</p><button class="text-link" type="button"><span>Құралды ашу</span><span>↗</span></button>';
  card.querySelector("button").addEventListener("click", () => goto("motion"));
  homeGrid.append(card);

  const section = document.createElement("section");
  section.className = "view tool-view";
  section.id = "view-motion";
  section.innerHTML = `
    <div class="tool-heading"><div><button class="back-link" type="button">← Басты бет</button><div class="eyebrow"><span class="eyebrow-line"></span><span>04 / VISION</span></div><h1>Қозғалыс камерасы</h1><p>Қозғалыс арқылы камераны ашып, көрсетілген нысанды танытыңыз.</p></div><span class="tool-badge">◉ Gemini Vision</span></div>
    <div class="motion-layout"><div class="panel motion-camera"><div class="motion-video-wrap"><div class="motion-placeholder" id="motionPlaceholder"><b>◉</b>Камераны ашып, би позасын көрсетіңіз немесе телефонды сілкіңіз.</div><video id="motionVideo" autoplay playsinline muted hidden></video><img id="motionPhotoPreview" alt="Таңдалған фото" hidden><canvas id="motionSkeleton" aria-hidden="true"></canvas><div class="motion-status" id="motionStatus">Камера жабық</div></div><label class="motion-target">Үлгі поза<select id="motionTargetPose"><option value="">Еркін тексеру</option><option>1-арабеск</option><option>2-арабеск</option><option>3-арабеск</option><option>4-арабеск</option><option>Écarté devant</option><option>Écarté derrière</option><option>Bras bas / дайындық</option><option>1-қол позициясы — екі қол алдында</option><option>2-қол позициясы — екі қол жанға</option><option>3-қол позициясы — 1 + 2</option><option>4-қол позициясы — бір қол жоғары, бір қол жанға</option><option>5-қол позициясы — екі қол жоғары</option></select></label><div class="motion-controls"><button class="button button-primary" id="openMotionCamera" type="button">Камераны ашу</button><button class="subtle-button" id="chooseMotionPhoto" type="button">Фото режимі</button><input id="motionPhotoInput" type="file" accept="image/*" hidden><button class="subtle-button" id="recognizeMotionObject" type="button" disabled>Позаны анықтау</button><button class="subtle-button" id="closeMotionCamera" type="button" disabled>Жабу</button></div></div><aside class="panel motion-side"><span class="side-kicker">БИ ПОЗАСЫН ТАНУ</span><h3>Қимылды көрсетіңіз.</h3><p>Үлгі позаны таңдаңыз. Live skeleton дене нүктелерін көрсетеді, ал қозғалыс тоқтағанда AI позаны автоматты тексереді.</p><label class="motion-auto"><input id="motionAuto" type="checkbox" checked> Қимыл тоқтағанда анықтау</label><div class="motion-result" id="motionResult"><small>ПОЗА НӘТИЖЕСІ</small><h2>Күтілуде…</h2><p>Камераға толық денеңіз көрінетіндей тұрыңыз.</p></div><p class="privacy-hint">Камера кадры Gemini API-ге позаны талдау үшін жіберіледі. Әр талдау API кредитін жұмсайды.</p></aside></div>`;
  document.querySelector("main").append(section);

  const video = section.querySelector("#motionVideo");
  const photoPreview = section.querySelector("#motionPhotoPreview");
  const skeletonCanvas = section.querySelector("#motionSkeleton");
  const targetPose = section.querySelector("#motionTargetPose");
  const photoInput = section.querySelector("#motionPhotoInput");
  const choosePhotoButton = section.querySelector("#chooseMotionPhoto");
  const placeholder = section.querySelector("#motionPlaceholder");
  const status = section.querySelector("#motionStatus");
  const result = section.querySelector("#motionResult");
  const openButton = section.querySelector("#openMotionCamera");
  const recognizeButton = section.querySelector("#recognizeMotionObject");
  const closeButton = section.querySelector("#closeMotionCamera");
  const auto = section.querySelector("#motionAuto");
  let stream = null;
  let photoData = null;
  let poseLandmarker = null;
  let poseFrameId = null;
  let motionFrameId = null;
  let lastMotionPixels = null;
  let lastPosePoints = null;
  let poseChanged = false;
  let stableSince = 0;
  let loadingPoseModel = false;
  let recognitionTimer = null;
  let recognizing = false;
  let lastShake = 0;

  function setStatus(message) { status.textContent = message; }
  const skeletonConnections = [[0,1],[1,2],[2,3],[3,7],[0,4],[4,5],[5,6],[6,8],[9,10],[11,12],[11,13],[13,15],[15,17],[15,19],[15,21],[12,14],[14,16],[16,18],[16,20],[16,22],[11,23],[12,24],[23,24],[23,25],[25,27],[27,29],[27,31],[24,26],[26,28],[28,30],[28,32]];
  function drawSkeleton(landmarks) {
    const ctx = skeletonCanvas.getContext("2d");
    skeletonCanvas.width = video.videoWidth || 640;
    skeletonCanvas.height = video.videoHeight || 480;
    ctx.clearRect(0, 0, skeletonCanvas.width, skeletonCanvas.height);
    if (!landmarks?.length) return;
    const trackedIndexes = [11,12,13,14,15,16,23,24,25,26,27,28];
    const currentPosePoints = trackedIndexes.map(index => ({ x: landmarks[index]?.x || 0, y: landmarks[index]?.y || 0 }));
    if (lastPosePoints) {
      const movement = currentPosePoints.reduce((sum, point, index) => sum + Math.hypot(point.x - lastPosePoints[index].x, point.y - lastPosePoints[index].y), 0) / currentPosePoints.length;
      if (movement > .012) { poseChanged = true; stableSince = 0; }
      else if (poseChanged && auto.checked && !recognizing) {
        if (!stableSince) stableSince = Date.now();
        if (Date.now() - stableSince > 700) { poseChanged = false; stableSince = 0; recognize(); }
      }
    }
    lastPosePoints = currentPosePoints;
    ctx.lineWidth = 4;
    ctx.strokeStyle = "#d2fc75";
    skeletonConnections.forEach(([a, b]) => {
      const first = landmarks[a];
      const second = landmarks[b];
      if (!first || !second || (first.visibility ?? 1) < .35 || (second.visibility ?? 1) < .35) return;
      ctx.beginPath();
      ctx.moveTo(first.x * skeletonCanvas.width, first.y * skeletonCanvas.height);
      ctx.lineTo(second.x * skeletonCanvas.width, second.y * skeletonCanvas.height);
      ctx.stroke();
    });
    ctx.fillStyle = "#fffdf9";
    landmarks.forEach(point => {
      if ((point.visibility ?? 1) < .35) return;
      ctx.beginPath();
      ctx.arc(point.x * skeletonCanvas.width, point.y * skeletonCanvas.height, 5, 0, Math.PI * 2);
      ctx.fill();
    });
  }
  async function loadPoseModel() {
    if (poseLandmarker || loadingPoseModel) return;
    loadingPoseModel = true;
    try {
      const vision = await import("https://cdn.jsdelivr.net/npm/@mediapipe/tasks-vision@1.4.0/+esm");
      const fileset = await vision.FilesetResolver.forVisionTasks("https://cdn.jsdelivr.net/npm/@mediapipe/tasks-vision@1.4.0/wasm");
      poseLandmarker = await vision.PoseLandmarker.createFromOptions(fileset, {
        baseOptions: { modelAssetPath: "https://storage.googleapis.com/mediapipe-models/pose_landmarker/pose_landmarker_lite/float16/1/pose_landmarker_lite.task" },
        runningMode: "VIDEO",
        numPoses: 1
      });
      setStatus("Live skeleton дайын · позаны көрсетіңіз");
    } catch (error) {
      console.warn("Pose model could not load", error);
      setStatus("Skeleton моделін жүктеу мүмкін болмады, камера жұмыс істеп тұр");
    } finally {
      loadingPoseModel = false;
    }
  }
  function startPoseTracking() {
    const tick = () => {
      if (!stream) return;
      if (poseLandmarker && video.readyState >= 2) {
        try {
          const output = poseLandmarker.detectForVideo(video, performance.now());
          drawSkeleton(output.landmarks?.[0]);
        } catch (error) {
          console.warn("Pose detection frame failed", error);
        }
      }
      poseFrameId = requestAnimationFrame(tick);
    };
    cancelAnimationFrame(poseFrameId);
    poseFrameId = requestAnimationFrame(tick);
    loadPoseModel();
  }
  function startMotionMonitor() {
    const sampleCanvas = document.createElement("canvas");
    sampleCanvas.width = 64;
    sampleCanvas.height = 48;
    const sampleContext = sampleCanvas.getContext("2d", { willReadFrequently: true });
    let lastSampleAt = 0;
    const sample = timestamp => {
      if (!stream) return;
      if (timestamp - lastSampleAt > 180) {
        lastSampleAt = timestamp;
        sampleContext.drawImage(video, 0, 0, 64, 48);
        const pixels = sampleContext.getImageData(0, 0, 64, 48).data;
        if (lastMotionPixels) {
          let difference = 0;
          for (let index = 0; index < pixels.length; index += 16) difference += Math.abs(pixels[index] - lastMotionPixels[index]);
          const moved = difference / (pixels.length / 16) > 10;
          if (moved) { poseChanged = true; stableSince = 0; }
          else if (poseChanged && auto.checked) {
            if (!stableSince) stableSince = Date.now();
            if (Date.now() - stableSince > 650) { poseChanged = false; stableSince = 0; recognize(); }
          }
        }
        lastMotionPixels = new Uint8ClampedArray(pixels);
      }
      motionFrameId = requestAnimationFrame(sample);
    };
    motionFrameId = requestAnimationFrame(sample);
  }
  function stopTracking() {
    cancelAnimationFrame(poseFrameId);
    cancelAnimationFrame(motionFrameId);
    poseFrameId = null;
    motionFrameId = null;
    lastMotionPixels = null;
    lastPosePoints = null;
    poseChanged = false;
    skeletonCanvas.getContext("2d").clearRect(0, 0, skeletonCanvas.width, skeletonCanvas.height);
  }
  async function openCamera() {
    if (stream) return;
    photoData = null;
    photoPreview.hidden = true;
    if (!navigator.mediaDevices?.getUserMedia) return setStatus("Бұл браузер камераны қолдамайды.");
    try {
      try {
        stream = await navigator.mediaDevices.getUserMedia({ video: { facingMode: "user", width: { ideal: 1280 }, height: { ideal: 720 } }, audio: false });
      } catch {
        stream = await navigator.mediaDevices.getUserMedia({ video: true, audio: false });
      }
      video.srcObject = stream;
      video.hidden = false;
      placeholder.hidden = true;
      recognizeButton.disabled = false;
      closeButton.disabled = false;
      openButton.disabled = true;
      setStatus("Камера ашық · затты көрсетіңіз");
      startPoseTracking();
      startMotionMonitor();
    } catch (error) {
      setStatus(error.name === "NotAllowedError" ? "Камераға рұқсат берілмеді." : "Камера ашылмады.");
    }
  }
  function closeCamera() {
    clearInterval(recognitionTimer);
    recognitionTimer = null;
    stopTracking();
    stream?.getTracks().forEach(track => track.stop());
    stream = null;
    video.srcObject = null;
    video.hidden = true;
    placeholder.hidden = false;
    recognizeButton.disabled = true;
    closeButton.disabled = true;
    openButton.disabled = false;
    setStatus("Камера жабық");
  }
  function showPhoto(data) {
    if (stream) closeCamera();
    photoData = data;
    photoPreview.src = data;
    photoPreview.hidden = false;
    placeholder.hidden = true;
    video.hidden = true;
    recognizeButton.disabled = false;
    setStatus("Фото таңдалды · тануға дайын");
  }
  async function recognize() {
    if ((!stream && !photoData) || recognizing || (stream && video.readyState < 2)) return;
    recognizing = true;
    recognizeButton.disabled = true;
    setStatus("Gemini нысанды танып жатыр…");
    let image = photoData;
    if (!image) {
      const canvas = document.createElement("canvas");
      const scale = Math.min(1, 800 / video.videoWidth);
      canvas.width = Math.max(1, Math.round(video.videoWidth * scale));
      canvas.height = Math.max(1, Math.round(video.videoHeight * scale));
      canvas.getContext("2d").drawImage(video, 0, 0, canvas.width, canvas.height);
      image = canvas.toDataURL("image/jpeg", .72);
    }
    try {
      const response = await fetch("/api/recognize", { method:"POST", headers:{"Content-Type":"application/json"}, body:JSON.stringify({ image, language:lang, mode:stream ? "pose" : "object", targetPose:targetPose.value }) });
      const data = await response.json().catch(() => ({}));
      if (!response.ok) throw new Error(data.error || "Тану мүмкін болмады.");
      const item = data.result || {};
      result.innerHTML = `<small>НӘТИЖЕ · ${safe(item.confidence || "medium")}</small><h2>${safe(item.name || "Анықталмады")}</h2><p>${safe(item.description || "")}</p>`;
      setStatus("Тану аяқталды");
    } catch (error) {
      result.innerHTML = `<small>ҚАТЕ</small><h2>Тану орындалмады</h2><p>${safe(error.message)}</p>`;
      setStatus("Қайталап көріңіз");
    } finally {
      recognizing = false;
      recognizeButton.disabled = false;
    }
  }
  openButton.addEventListener("click", openCamera);
  choosePhotoButton.addEventListener("click", () => { if (stream) closeCamera(); photoInput.click(); });
  photoInput.addEventListener("change", () => {
    const file = photoInput.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => showPhoto(reader.result);
    reader.readAsDataURL(file);
  });
  recognizeButton.addEventListener("click", recognize);
  closeButton.addEventListener("click", closeCamera);
  section.querySelector(".back-link").addEventListener("click", () => goto("home"));
  auto.addEventListener("change", () => {
    if (!auto.checked) { poseChanged = false; stableSince = 0; }
  });
  let lastMotionVector = null;
  window.addEventListener("devicemotion", event => {
    const acceleration = event.accelerationIncludingGravity;
    if (!acceleration) return;
    const vector = [acceleration.x || 0, acceleration.y || 0, acceleration.z || 0];
    const change = lastMotionVector ? Math.hypot(...vector.map((value, index) => value - lastMotionVector[index])) : 0;
    lastMotionVector = vector;
    if (change > 4.5 && Date.now() - lastShake > 1800) { lastShake = Date.now(); openCamera(); }
  });
  openButton.addEventListener("click", async () => {
    if ("DeviceMotionEvent" in window && typeof window.DeviceMotionEvent.requestPermission === "function") {
      try { await window.DeviceMotionEvent.requestPermission(); } catch { /* camera still works */ }
    }
  }, { once:true });
}

injectMotionVisionTool();
