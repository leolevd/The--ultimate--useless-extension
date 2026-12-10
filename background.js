async function main() {
    let balance = 0
    let coinids = []
    const stateReady = chrome.storage.local.get(["coins", "coinids"]).then(async stored => {
        balance = Number.isFinite(stored.coins) ? stored.coins : 0
        coinids = Array.isArray(stored.coinids) ? stored.coinids : []
        await chrome.storage.local.set({ coins: balance, coinids: coinids })
    })

    chrome.runtime.onMessage.addListener(async (msg, sender, sendResponse) => {
        await stateReady
        if (msg.type === "start") {
            await chrome.storage.local.set({ "started": true })
            const [activeTab] = await chrome.tabs.query({ active: true, currentWindow: true })
            if (!activeTab || activeTab.id === undefined) {
                throw new Error("No active tab is available for coin injection")
            }
            await init(activeTab.id)
        } else if (msg.type === "newpage") {
            if (!sender.tab || sender.tab.id === undefined) {
                console.error("The new-page message did not include a tab ID")
                return
            }
            await init(sender.tab.id)
        } else if (msg.type === "claimcoin") {
            return await useupcoin(msg.cid)
        }
    });

    async function generatecoin() {
        const cid = crypto.randomUUID()
        coinids.push(cid)
        await chrome.storage.local.set({ "coinids": coinids })
        return cid
    }

    async function useupcoin(cid) {
        const coinIndex = coinids.indexOf(cid)
        if (cid == null || coinIndex === -1) {
            return { claimed: false, balance: balance }
        }

        coinids[coinIndex] = null
        balance++
        await chrome.storage.local.set({ coinids: coinids, coins: balance })
        console.log("coin!")
        return { claimed: true, balance: balance }
    }

    async function init(tabId) {
        const { started } = await chrome.storage.local.get("started")
        if (started !== true) {
            return
        }

        const newCoinIds = []
        for (let i = 0; i <= 10; i++) {
            newCoinIds.push(await generatecoin())
        }

        await chrome.tabs.sendMessage(tabId, { type: "injectcoins", ids: newCoinIds })
    }
}
main()