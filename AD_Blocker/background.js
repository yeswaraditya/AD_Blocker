const RULESET_ID = "request_1";
const STORAGE_KEY = "adBlockerEnabled";

async function getStoredEnabledState() {
    const stored = await chrome.storage.local.get({ [STORAGE_KEY]: true });
    return Boolean(stored[STORAGE_KEY]);
}

async function syncRulesetFromStorage() {
    const enabled = await getStoredEnabledState();
    await chrome.declarativeNetRequest.updateEnabledRulesets(
        enabled
            ? { enableRulesetIds: [RULESET_ID] }
            : { disableRulesetIds: [RULESET_ID] }
    );
}

chrome.runtime.onInstalled.addListener(() => {
    syncRulesetFromStorage().catch((error) => {
        console.error("Failed to sync ad blocker ruleset on install:", error);
    });
});

chrome.runtime.onStartup.addListener(() => {
    syncRulesetFromStorage().catch((error) => {
        console.error("Failed to sync ad blocker ruleset on startup:", error);
    });
});
