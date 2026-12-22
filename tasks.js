// The tasks on the page. Add one here; take it out when it is done.
// level: none, kotlin or android. game: one of the games below; when another joins, add its repository there.
const games = {
  BeadsLeads: "https://github.com/KVRLabs/BeadsLeadsAndroid",
};
const tasks = [
  { game: "BeadsLeads", level: "none", title: "Play a few games and report what breaks", text: "Try every mode, rotate the phone, leave a game and come back to it.", learn: "Writing a bug report someone can act on" },
  { game: "BeadsLeads", level: "none", title: "Play with TalkBack on", text: "Use the game with Android's screen reader and note where you get lost.", learn: "How people use apps without seeing them" },
  { game: "BeadsLeads", level: "none", title: "Translate the game into your language", text: "The game is in English, French and Arabic. All its words are in one file.", learn: "Android resources and your first pull request", where: "app/src/main/res/values/strings.xml" },
  { game: "BeadsLeads", level: "kotlin", title: "Add previews to a screen", text: "Let Android Studio show a screen without running the game. Start with one.", learn: "Compose previews and how state reaches the UI", where: "presentation/menu" },
  { game: "BeadsLeads", level: "kotlin", title: "Draw a new background", text: "Every scene is drawn in code, with no image files. Design one of your own.", learn: "Drawing with Canvas in Compose", where: "presentation/components/Scenery.kt" },
  { game: "BeadsLeads", level: "kotlin", title: "Save the chosen look by name", text: "Bead colors and backgrounds are saved by their place in a list, so reordering it would change a player's choice. Keep what players already saved.", learn: "DataStore and moving saved data safely", where: "data/DataStoreRepositories.kt" },
  { game: "BeadsLeads", level: "android", title: "Write a UI test for one screen", text: "Open a screen, tap something, and check what the player sees.", learn: "Compose testing and semantics", where: "presentation/puzzle" },
  { game: "BeadsLeads", level: "android", title: "Update the libraries", text: "Lint lists the outdated ones. Move them up a few at a time and check nothing breaks.", learn: "Gradle, version catalogs and reading release notes", where: "gradle/libs.versions.toml" },
];

{
  const list = document.getElementById("list");
  const buttons = [...document.querySelectorAll(".filter button")];
  const issue = (t) => `${games[t.game]}/issues/new?` + new URLSearchParams({
    title: t.title,
    body: `I'd like to work on this.\n\n${t.text}${t.where ? `\n\n**Where:** \`${t.where}\`` : ""}\n\n**My plan or questions:**\n`,
  });
  const show = (level) => {
    buttons.forEach((b) => b.setAttribute("aria-pressed", b.dataset.level === level));
    list.innerHTML = tasks.filter((t) => level === "all" || t.level === level).map((t) => `<li>
      <div><span class="tag">${t.game}</span><h3>${t.title}</h3><p>${t.text}</p></div>
      <div><strong>You'll learn</strong><br>${t.learn}${t.where ? `<small>In <code>${t.where}</code></small>` : ""}</div>
      <a class="button" href="${issue(t).replaceAll("&", "&amp;")}" aria-label="Start this task: ${t.title}">Start this</a>
    </li>`).join("");
  };
  buttons.forEach((b) => b.addEventListener("click", () => show(b.dataset.level)));
  show("all");
}
