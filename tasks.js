// The tasks on the page. Add one here; take it out when it is done.
// level: none, kotlin or android. game: one of the games below; when another joins, add its repository there.
// fr and ar: the title, text and learn in French and Arabic. Without them the task shows in English.
const games = {
  BeadsLeads: "https://github.com/KVRLabs/BeadsLeadsAndroid",
};
const tasks = [
  { game: "BeadsLeads", level: "none", title: "Play a few games and report what breaks", text: "Try every mode, rotate the phone, leave a game and come back to it.", learn: "Writing a bug report someone can act on",
    fr: ["Joue quelques parties et signale ce qui ne marche pas", "Essaie chaque mode, tourne le téléphone, quitte une partie et reviens-y.", "Écrire un rapport de bug utile"],
    ar: ["العب بضع مباريات وأبلغ عن الأعطال", "جرّب كل الأوضاع، ودوّر الهاتف، واترك مباراة ثم عُد إليها.", "كتابة بلاغ عن خطأ يفيد من يصلحه"] },
  { game: "BeadsLeads", level: "none", title: "Play with TalkBack on", text: "Use the game with Android's screen reader and note where you get lost.", learn: "How people use apps without seeing them",
    fr: ["Joue avec TalkBack activé", "Utilise le jeu avec le lecteur d'écran d'Android et note où tu te perds.", "Comment on utilise une app sans la voir"],
    ar: ["العب مع تشغيل TalkBack", "استخدم اللعبة مع قارئ الشاشة في Android ودوّن أين تضيع.", "كيف يستخدم الناس التطبيقات دون رؤيتها"] },
  { game: "BeadsLeads", level: "none", title: "Translate the game into your language", text: "The game is in English, French and Arabic. All its words are in one file.", learn: "Android resources and your first pull request", where: "app/src/main/res/values/strings.xml",
    fr: ["Traduis le jeu dans ta langue", "Le jeu est en anglais, en français et en arabe. Tous ses textes sont dans un seul fichier.", "Les ressources Android et ta première pull request"],
    ar: ["ترجم اللعبة إلى لغتك", "اللعبة بالإنجليزية والفرنسية والعربية، وكل نصوصها في ملف واحد.", "موارد Android وأول pull request لك"] },
  { game: "BeadsLeads", level: "kotlin", title: "Add previews to a screen", text: "Let Android Studio show a screen without running the game. Start with one.", learn: "Compose previews and how state reaches the UI", where: "presentation/menu",
    fr: ["Ajoute des aperçus à un écran", "Permets à Android Studio d'afficher un écran sans lancer le jeu. Commence par un seul.", "Les aperçus Compose et comment l'état arrive à l'interface"],
    ar: ["أضف معاينات إلى شاشة", "اجعل Android Studio يعرض شاشة دون تشغيل اللعبة. ابدأ بواحدة.", "معاينات Compose وكيف تصل الحالة إلى الواجهة"] },
  { game: "BeadsLeads", level: "kotlin", title: "Draw a new background", text: "Every scene is drawn in code, with no image files. Design one of your own.", learn: "Drawing with Canvas in Compose", where: "presentation/components/Scenery.kt",
    fr: ["Dessine un nouveau décor", "Chaque décor est dessiné en code, sans aucune image. Crée le tien.", "Dessiner avec Canvas dans Compose"],
    ar: ["ارسم خلفية جديدة", "كل الخلفيات مرسومة بالشيفرة دون ملفات صور. صمّم خلفيتك.", "الرسم باستخدام Canvas في Compose"] },
  { game: "BeadsLeads", level: "kotlin", title: "Save the chosen look by name", text: "Bead colors and backgrounds are saved by their place in a list, so reordering it would change a player's choice. Keep what players already saved.", learn: "DataStore and moving saved data safely", where: "data/DataStoreRepositories.kt",
    fr: ["Enregistre le style choisi par son nom", "Les couleurs des perles et les décors sont enregistrés selon leur place dans une liste : la réordonner changerait le choix du joueur. Préserve ce qui est déjà enregistré.", "DataStore et la migration de données sans perte"],
    ar: ["احفظ المظهر المختار باسمه", "تُحفظ ألوان الخرز والخلفيات حسب ترتيبها في القائمة، وتغيير الترتيب يغيّر اختيار اللاعب. حافظ على ما حفظه اللاعبون من قبل.", "DataStore ونقل البيانات المحفوظة بأمان"] },
  { game: "BeadsLeads", level: "android", title: "Write a UI test for one screen", text: "Open a screen, tap something, and check what the player sees.", learn: "Compose testing and semantics", where: "presentation/puzzle",
    fr: ["Écris un test d'interface pour un écran", "Ouvre un écran, touche un élément et vérifie ce que voit le joueur.", "Les tests Compose et la sémantique"],
    ar: ["اكتب اختبار واجهة لشاشة واحدة", "افتح شاشة والمس شيئًا وتحقق مما يراه اللاعب.", "اختبارات Compose والدلالات (semantics)"] },
  { game: "BeadsLeads", level: "android", title: "Update the libraries", text: "Lint lists the outdated ones. Move them up a few at a time and check nothing breaks.", learn: "Gradle, version catalogs and reading release notes", where: "gradle/libs.versions.toml",
    fr: ["Mets à jour les bibliothèques", "Lint liste celles qui sont dépassées. Mets-les à jour petit à petit et vérifie que rien ne casse.", "Gradle, les catalogues de versions et la lecture des notes de version"],
    ar: ["حدّث المكتبات", "يعرض Lint المكتبات القديمة. حدّثها قليلًا قليلًا وتأكد من أن كل شيء يعمل.", "Gradle وفهارس الإصدارات وقراءة ملاحظات الإصدار"] },
];

const words = {
  en: { learn: "You'll learn", where: "In", start: "Start this", label: "Start this task:" },
  fr: { learn: "Tu apprendras", where: "Dans", start: "Commencer", label: "Commencer cette tâche :" },
  ar: { learn: "ستتعلّم", where: "في", start: "ابدأ", label: "ابدأ هذه المهمة:" },
};

{
  const lang = document.documentElement.lang;
  const w = words[lang];
  const list = document.getElementById("list");
  const buttons = [...document.querySelectorAll(".filter button")];
  // Issues are always in English, so everyone in the project can read them.
  const issue = (t) => `${games[t.game]}/issues/new?` + new URLSearchParams({
    title: t.title,
    body: `I'd like to work on this.\n\n${t.text}${t.where ? `\n\n**Where:** \`${t.where}\`` : ""}\n\n**My plan or questions:**\n`,
  });
  const show = (level) => {
    buttons.forEach((b) => b.setAttribute("aria-pressed", b.dataset.level === level));
    list.innerHTML = tasks.filter((t) => level === "all" || t.level === level).map((t) => {
      const [title, text, learn] = t[lang] || [t.title, t.text, t.learn];
      return `<li>
      <div><span class="tag">${t.game}</span><h3>${title}</h3><p>${text}</p></div>
      <div><strong>${w.learn}</strong><br>${learn}${t.where ? `<small>${w.where} <code>${t.where}</code></small>` : ""}</div>
      <a class="button" href="${issue(t).replaceAll("&", "&amp;")}" aria-label="${w.label} ${title}">${w.start}</a>
    </li>`;
    }).join("");
  };
  buttons.forEach((b) => b.addEventListener("click", () => show(b.dataset.level)));
  show("all");
}
