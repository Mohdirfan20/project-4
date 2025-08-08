document.addEventListener('DOMContentLoaded', async () => {
  const list = document.getElementById('list');
  const data = await chrome.storage.local.get(['sites']);
  const sites = data.sites || {};

  const productiveSites = ["leetcode.com", "github.com", "chat.openai.com"];
  let totalTime = 0;

  for (const site in sites) {
    const time = sites[site];
    totalTime += time;

    const div = document.createElement('div');
    div.className = 'site';

    const className = productiveSites.includes(site) ? 'productive' : 'unproductive';
    div.innerHTML = `<span class="${className}">${site}</span><span>${formatTime(time)}</span>`;
    list.appendChild(div);
  }

  // Show total
  const totalDiv = document.createElement('div');
  totalDiv.className = 'site';
  totalDiv.style.fontWeight = 'bold';
  totalDiv.innerHTML = `<span>Total Time</span><span>${formatTime(totalTime)}</span>`;
  list.prepend(totalDiv);

  // Clear button
  document.getElementById('clear').addEventListener('click', () => {
    chrome.storage.local.clear(() => {
      list.innerHTML = '';
    });
  });
});

function formatTime(seconds) {
  const mins = Math.floor(seconds / 60);
  const secs = seconds % 60;
  return `${mins}m ${secs}s`;
}
