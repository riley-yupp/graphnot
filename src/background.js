// Set up redirect rules when extension is installed or updated
chrome.runtime.onInstalled.addListener(() => {
  const rules = [
    {
      id: 1,
      priority: 2,
      action: {
        type: "redirect",
        redirect: {
          regexSubstitution: "https://github.com/\\1/\\2/pull/\\3"
        }
      },
      condition: {
        regexFilter: "^https?://app\\.graphite\\.com/github/pr/([^/]+)/([^/]+)/(\\d+).*",
        resourceTypes: ["main_frame"]
      }
    },
  ];

  // Add the redirect rules
  chrome.declarativeNetRequest.updateDynamicRules({
    removeRuleIds: [1, 2], // Remove any existing rules with these IDs
    addRules: rules
  });
});

