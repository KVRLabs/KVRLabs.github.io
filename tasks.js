// The tasks on the page. Add one here; take it out when it is done.
// level: none, kotlin or android. app: one of the apps below; when another joins, add its repository there.
const apps = {
  BeadsLeads: "https://github.com/KVRLabs/BeadsLeadsAndroid",
  Gainy: "https://github.com/KVRLabs/gainy",
};
const tasks = [
  { app: "BeadsLeads", level: "none", title: "Play a few games and report what breaks", text: "Try every mode, rotate the phone, leave a game and come back to it.", learn: "Writing a bug report someone can act on" },
  { app: "Gainy", level: "none", title: "Log a workout and report what breaks", text: "Create a routine, start it, log some sets and finish. Note anything confusing or wrong.", learn: "Writing a bug report someone can act on" },
  { app: "BeadsLeads", level: "none", title: "Play with TalkBack on", text: "Use the game with Android's screen reader and note where you get lost.", learn: "How people use apps without seeing them" },
  { app: "BeadsLeads", level: "none", title: "Translate the game into your language", text: "The game is in English, French and Arabic. All its words are in one file.", learn: "Android resources and your first pull request", where: "app/src/main/res/values/strings.xml" },
  { app: "BeadsLeads", level: "kotlin", title: "Add previews to a screen", text: "Let Android Studio show a screen without running the game. Start with one.", learn: "Compose previews and how state reaches the UI", where: "presentation/menu" },
  { app: "Gainy", level: "kotlin", title: "Keep warm-up sets out of the records", text: "A set marked as a warm-up can become a personal record today. Only working sets should count.", learn: "Following an action from the screen to the saved data", where: "presentation/workout/WorkoutViewModel.kt" },
  { app: "Gainy", level: "kotlin", title: "Keep the timers when the phone rotates", text: "Turning the phone sets the workout and rest timers back to the start. Make them survive it.", learn: "How Compose remembers and saves state", where: "presentation/workout/WorkoutScreen.kt" },
  { app: "Gainy", level: "kotlin", title: "Check a set before logging it", text: "Letters or an empty field are logged as 0. Show the number keyboard, and say what is missing.", learn: "Text fields and checking what people type", where: "presentation/workout/WorkoutScreen.kt" },
  { app: "BeadsLeads", level: "kotlin", title: "Draw a new background", text: "Every scene is drawn in code, with no image files. Design one of your own.", learn: "Drawing with Canvas in Compose", where: "presentation/components/Scenery.kt" },
  { app: "BeadsLeads", level: "kotlin", title: "Save the chosen look by name", text: "Bead colors and backgrounds are saved by their place in a list, so reordering it would change a player's choice. Keep what players already saved.", learn: "DataStore and moving saved data safely", where: "data/DataStoreRepositories.kt" },
  { app: "BeadsLeads", level: "android", title: "Write a UI test for one screen", text: "Open a screen, tap something, and check what the player sees.", learn: "Compose testing and semantics", where: "presentation/puzzle" },
  { app: "Gainy", level: "android", title: "Test the personal records", text: "The only tests are the samples from Android Studio. Check that a heavier set, or more reps at the same weight, replaces a record.", learn: "Testing code that saves data", where: "data/repository/WorkoutRepositoryImpl.kt" },
  { app: "BeadsLeads", level: "android", title: "Update the libraries", text: "Lint lists the outdated ones. Move them up a few at a time and check nothing breaks.", learn: "Gradle, version catalogs and reading release notes", where: "gradle/libs.versions.toml" },
];

{
  const list = document.getElementById("list");
  const buttons = [...document.querySelectorAll(".filter button")];
  const issue = (t) => `${apps[t.app]}/issues/new?` + new URLSearchParams({
    title: t.title,
    body: `I'd like to work on this.\n\n${t.text}${t.where ? `\n\n**Where:** \`${t.where}\`` : ""}\n\n**My plan or questions:**\n`,
  });
  const show = (level) => {
    buttons.forEach((b) => b.setAttribute("aria-pressed", b.dataset.level === level));
    list.innerHTML = tasks.filter((t) => level === "all" || t.level === level).map((t) => `<li>
      <div><span class="tag">${t.app}</span><h3>${t.title}</h3><p>${t.text}</p></div>
      <div><strong>You'll learn</strong><br>${t.learn}${t.where ? `<small>In <code>${t.where}</code></small>` : ""}</div>
      <a class="button" href="${issue(t).replaceAll("&", "&amp;")}" aria-label="Start this task: ${t.title}">Start this</a>
    </li>`).join("");
  };
  buttons.forEach((b) => b.addEventListener("click", () => show(b.dataset.level)));
  show("all");
}
