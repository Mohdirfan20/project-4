let currentSite = null;
let startTime = Date.now();

chrome.tabs.onActivated.addListener(async (activeInfo) => {
  await trackTime();
  const tab = await chrome.tabs.get(activeInfo.tabId);
  if (tab && tab.url) {
    currentSite = getDomain(tab.url);
    startTime = Date.now();
  }
});

chrome.tabs.onUpdated.addListener(async (tabId, changeInfo, tab) => {
  if (tab.active && changeInfo.status === "complete" && tab.url) {
    await trackTime();
    currentSite = getDomain(tab.url);
    startTime = Date.now();
  }
});

async function trackTime() {
  if (!currentSite) return;
  const timeSpent = Math.floor((Date.now() - startTime) / 1000);
  const data = await chrome.storage.local.get(["sites"]);
  const sites = data.sites || {};
  sites[currentSite] = (sites[currentSite] || 0) + timeSpent;
  await chrome.storage.local.set({ sites });
}

function getDomain(url) {
  try {
    const u = new URL(url);
    return u.hostname.replace("www.", "");
  } catch (err) {
    return null;
  }
}
