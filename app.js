const apiKeyInput = document.querySelector('#apiKey');
const tokenIdsInput = document.querySelector('#tokenIds');
const output = document.querySelector('#output');
const statusNode = document.querySelector('#status');
const fetchButton = document.querySelector('#fetchPrices');
const copyExampleButton = document.querySelector('#copyExample');

const STORAGE_KEY = 'jupiter_api_key';

apiKeyInput.value = localStorage.getItem(STORAGE_KEY) ?? '';

function setStatus(message, variant = '') {
  statusNode.textContent = message;
  statusNode.className = `status ${variant}`.trim();
}

function getTokenIds() {
  return tokenIdsInput.value
    .split(',')
    .map((id) => id.trim())
    .filter(Boolean);
}

async function fetchPrices() {
  const apiKey = apiKeyInput.value.trim();
  const tokenIds = getTokenIds();

  if (!apiKey) {
    setStatus('Please provide your Jupiter API key.', 'error');
    return;
  }

  if (!tokenIds.length) {
    setStatus('Please enter at least one token mint ID.', 'error');
    return;
  }

  localStorage.setItem(STORAGE_KEY, apiKey);

  fetchButton.disabled = true;
  setStatus('Loading latest prices...');
  output.textContent = 'Fetching from https://api.jup.ag/price/v3 ...';

  try {
    const url = `https://api.jup.ag/price/v3?ids=${encodeURIComponent(tokenIds.join(','))}`;
    const response = await fetch(url, {
      headers: {
        'x-api-key': apiKey,
      },
    });

    if (!response.ok) {
      const body = await response.text();
      throw new Error(`API request failed (${response.status}): ${body}`);
    }

    const price = await response.json();
    output.textContent = JSON.stringify(price, null, 2);
    setStatus(`Loaded ${tokenIds.length} token price entries.`, 'success');
  } catch (error) {
    output.textContent = String(error);
    setStatus('Could not fetch prices. Check API key, token IDs, and CORS settings.', 'error');
  } finally {
    fetchButton.disabled = false;
  }
}

async function copyExample() {
  const example = `const price = await (\n  await fetch(\n    'https://api.jup.ag/price/v3?ids=So11111111111111111111111111111111111111112,JUPyiwrYJFskUPiHa7hkeR8VUtAeFoSYbKedZNsDvCN',\n    {\n      headers: {\n        'x-api-key': 'your-api-key',\n      },\n    }\n  )\n).json();\nconsole.log(JSON.stringify(price, null, 2));`;

  try {
    await navigator.clipboard.writeText(example);
    setStatus('Example request copied to clipboard.', 'success');
  } catch {
    setStatus('Copy failed. You can manually copy from the page source.', 'error');
  }
}

fetchButton.addEventListener('click', fetchPrices);
copyExampleButton.addEventListener('click', copyExample);
