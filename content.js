chrome.runtime.sendMessage({ type: "newpage" })
    .catch(error => console.error("Could not request coins for this page", error))

chrome.runtime.onMessage.addListener((msg) => {
    if (msg.type === "injectcoins") {
        msg.ids.forEach(coinId => {
            const containingdiv = document.createElement("div")
            const coinButton = document.createElement("button")
            coinButton.className = "uselesscoin"
            coinButton.type = "button"
            coinButton.setAttribute("aria-label", "Claim coin")
            coinButton.textContent = "1"
            coinButton.style.width = "15px"
            coinButton.style.height = "15px"
            coinButton.style.borderRadius = "50%"
            coinButton.style.backgroundColor = "gold"
            coinButton.style.border = "1px solid goldenrod"
            coinButton.style.alignItems = "center"
            coinButton.style.justifyContent = "center"
            coinButton.style.display = "flex"
            coinButton.style.fontSize = "small"
            coinButton.style.boxSizing = "border-box"
            coinButton.style.padding = "0"
            coinButton.style.margin = "0"

            const coinIdElement = document.createElement("span")
            coinIdElement.className = "coin-id"
            coinIdElement.hidden = true
            coinIdElement.textContent = coinId
            coinButton.appendChild(coinIdElement)

            const size = 15;
            const x = Math.random() * Math.max(0, window.innerWidth - size);
            const y = Math.random() * Math.max(0, window.innerHeight - size);
            coinButton.style.position = "fixed";
            coinButton.style.left = "0";
            coinButton.style.top = "0";
            coinButton.style.transform = `translate(${x}px, ${y}px)`;

            coinButton.addEventListener("click", () => {
                coinButton.disabled = true
                chrome.runtime.sendMessage({ type: "claimcoin", cid: coinId })
                    .then(result => {
                        if (!result || result.claimed !== true) {
                            coinButton.disabled = false
                            console.warn("Coin claim was rejected", coinId)
                            return
                        }

                        console.log("Coin claimed. Balance:", result.balance)
                        containingdiv.remove()
                    })
                    .catch(error => {
                        coinButton.disabled = false
                        console.error("Could not claim coin", error)
                    })
            })

            containingdiv.appendChild(coinButton)
            document.body.appendChild(containingdiv);
        });
    }
});