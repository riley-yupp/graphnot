// Set up redirect rule when extension is installed or updated
chrome.runtime.onInstalled.addListener(() => {
  // Define the redirect rule
  const redirectRule = {
    id: 1,
    priority: 1,
    action: {
      type: "redirect",
      redirect: { url: "https://github.com" }
    },
    condition: {
      urlFilter: "*://app.graphite.com/*",
      resourceTypes: ["main_frame"]
    }
  };

  // Add the redirect rule
  chrome.declarativeNetRequest.updateDynamicRules({
    removeRuleIds: [1], // Remove any existing rule with this ID
    addRules: [redirectRule]
  });
});

