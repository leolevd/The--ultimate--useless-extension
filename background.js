chrome.runtime.onMessage.addListener((msg, sender, sendResponse) => {
    if (msg.type === "newpage") {
        init()
    } else if (msg.type == "claimcoin") {

    }
});
// chrome.storage.local.set({})
balance = chrome.storage.local.get("coins")
if (!balance) {
    balance = 0
    chrome.storage.local.set({"coins": 0})
}
let coinids = []
function generatecoin() {
    cid = crypto.randomUUID()
    coinids.push(cid)
    chrome.storage.local.set({"coinids": coinids})
}
function useupcoin(cid) {
    if (cid in coinids && cid != null) {
        coinids[coinids.indexOf(cid)] = null
    }
    balance++
    chrome.storage.local.set({"coins": balance})

}

function init() {

}