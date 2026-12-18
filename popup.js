let rickplace = document.querySelector("p")
let template = `<span style="color: {COLOR};">{TEXT}</span>`
const text = ["Never gonna ", "give you up<br>", "Never gonna ", "let you down<br>", "Never gonna ", "run around<br>", "And desert ", "you<br>", "Never gonna ", "make you cry<br>", "Never gonna ", "say goodbye<br>", "Never gonna ", "tell a lie<br>", "And hurt ", "you"]
const colors = ["red", "green", "blue", "goldenrod"]

count = 0;
(async () => {
    for (var elem in text) {
        console.log(elem, text)
        rickplace.innerHTML += template.replace("{COLOR}", colors[count % colors.length]).replace("{TEXT}", text[elem])
        count++
        await new Promise(resolve => setTimeout(resolve, 500))
    }
    rickplace.innerHTML = ""
    start()
})();
const thedivcode = `
    <h2>The <strong>ULTIMATE</strong> useless extension</h2>
    <div class="column">
        <button>START</button>
        <button>PROCRASTINATE</button>
        <button>START OFC</button>
        <button class="red">yeah sure start bcz why not</button>
    </div>
`
function start() {
    let thediv = document.createElement("div")
    thediv.innerHTML = thedivcode
    thediv.querySelectorAll("button").forEach(button => {
        button.addEventListener("click", actuallystart)
    })
    document.body.appendChild(thediv)
}

function actuallystart() {
    chrome.runtime.sendMessage({ type: "start" })
        .catch(error => console.error("Could not start the extension sobbbb i hope it started tooooo it has ts in it.", error))
}