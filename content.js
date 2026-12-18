let balance = 0

chrome.runtime.sendMessage({ type: "newpage" })
    .catch(error => console.error("Could not request coins for this page", error))

chrome.runtime.onMessage.addListener((msg) => {
    if (msg.type === "injectcoins") {
        msg.ids.forEach(coinId => {
            const containingdiv = document.createElement("div")
            const cbutton = document.createElement("button")
            cbutton.className = "uselesscoin"
            cbutton.type = "button"
            cbutton.setAttribute("aria-label", "Claim coin")
            cbutton.textContent = "1"
            cbutton.style.width = "15px"
            cbutton.style.height = "15px"
            cbutton.style.borderRadius = "50%"
            cbutton.style.backgroundColor = "gold"
            cbutton.style.border = "1px solid goldenrod"
            cbutton.style.alignItems = "center"
            cbutton.style.justifyContent = "center"
            cbutton.style.display = "flex"
            cbutton.style.fontSize = "small"
            cbutton.style.boxSizing = "border-box"
            cbutton.style.padding = "0"
            cbutton.style.margin = "0"

            const cid_elem = document.createElement("span")
            cid_elem.className = "coin-id"
            cid_elem.hidden = true
            cid_elem.textContent = coinId
            cbutton.appendChild(cid_elem)

            const size = 15;
            const x = Math.random() * Math.max(0, window.innerWidth - size);
            const y = Math.random() * Math.max(0, window.innerHeight - size);
            cbutton.style.position = "fixed";
            cbutton.style.left = "0";
            cbutton.style.top = "0";
            cbutton.style.transform = `translate(${x}px, ${y}px)`;

            cbutton.addEventListener("click", () => {
                cbutton.disabled = true
                chrome.runtime.sendMessage({ type: "claimcoin", cid: coinId })
                    .then(result => {
                        if (!result || result.claimed !== true) {
                            cbutton.disabled = false
                            console.warn("rejected", coinId)
                            return
                        }

                        console.log("claimed, balance:", result.balance)
                        balance++
                        containingdiv.remove()
                    })
                    .catch(error => {
                        cbutton.disabled = false
                        console.error("cant claim", error)
                    })
            })

            containingdiv.appendChild(cbutton)
            document.body.appendChild(containingdiv);
        });
    }
});

setInterval(function(){
    if (balance >= 5) {
        if (!window.bdvd) {
            const dvd = document.createElement("img")
            dvd.src = "https://cdn.hackclub.com/01a260bb-5088-73ab-94e2-cca1603b3e1d/DVD.png"
            dvd.alt = "DVD logo"
            dvd.style.position = "fixed"
            dvd.style.left = "0"
            dvd.style.top = "0"
            dvd.style.width = "120px"
            dvd.style.height = "auto"
            dvd.style.zIndex = "2147483647"
            dvd.style.pointerEvents = "none"
            document.body.appendChild(dvd)
            window.bdvd = {element: dvd, x: 0, y: 0, dx: 8, dy: 6}
        }
        const curelem = window.bdvd
        const maxx = Math.max(0, window.innerWidth - curelem.element.offsetWidth)
        const maxy = Math.max(0, window.innerHeight - curelem.element.offsetHeight)
        curelem.x += curelem.dx
        curelem.y += curelem.dy
        if (curelem.x <= 0 || curelem.x >= maxx) {curelem.dx *= -1; balance++}
        if (curelem.y <= 0 || curelem.y >= maxy) {curelem.dy *= -1; balance++}
        curelem.x = Math.min(maxx, Math.max(0, curelem.x))
        curelem.y = Math.min(maxy, Math.max(0, curelem.y))
        curelem.element.style.transform = `translate(${curelem.x}px, ${curelem.y}px)`
    }
}, 10)

setInterval(function(){
    if (balance >= 10) {
        document.body.style.backgroundColor = ["red", "orange", "yellow", "green", "lightblue", "blue", "purple"][Math.floor(Math.random() * 7)]
        balance++
    }
}, 1000)

setInterval(() => {
    if (balance >= 25) {
        let elems = document.body.children
        for (let i = 0; i < elems.length; i++) {
            if (elems.item(i) !== null) {
                elems.item(i).style.transform = `translate(${(Math.random() - 0.5) * 40}px, ${(Math.random()-0.5) * 40}px)`
            }
        }
        balance += 10
    }
}, 5000);

setInterval(() => {
    if (balance >= 100) {
        window.location.href = "https://www.youtube.com/watch?v=dQw4w9WgXcQ"
    }
}, 1000);
