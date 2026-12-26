const RULESET_ID = "request_1";
const STORAGE_KEY = "adBlockerEnabled";

async function getStoredEnabledState() {
    const stored = await chrome.storage.local.get({ [STORAGE_KEY]: true });
    return Boolean(stored[STORAGE_KEY]);
}

async function setRulesetEnabled(enabled) {
    await chrome.declarativeNetRequest.updateEnabledRulesets(
        enabled
            ? { enableRulesetIds: [RULESET_ID] }
            : { disableRulesetIds: [RULESET_ID] }
    );
}

async function persistEnabledState(enabled) {
    await chrome.storage.local.set({ [STORAGE_KEY]: enabled });
    await setRulesetEnabled(enabled);
}

document.addEventListener("DOMContentLoaded", async () => {
    const checkbox = document.getElementById("adBlockerCheckbox");
    if (!checkbox) {
        return;
    }

    try {
        const enabled = await getStoredEnabledState();
        checkbox.checked = enabled;
        await setRulesetEnabled(enabled);
    } catch (error) {
        console.error("Failed to restore ad blocker state:", error);
    }

    checkbox.addEventListener("change", async () => {
        const enabled = checkbox.checked;
        try {
            await persistEnabledState(enabled);
        } catch (error) {
            checkbox.checked = !enabled;
            console.error("Failed to update ad blocker state:", error);
        }
    });
});
