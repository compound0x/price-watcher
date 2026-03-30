# price-watcher.com

Simple static site that fetches token prices from the Jupiter Price API (`/price/v3`).

## Run locally

```bash
python3 -m http.server 8080
```

Then open `http://localhost:8080` and add your Jupiter API key.

## Jupiter API example

```js
const price = await (
  await fetch(
    'https://api.jup.ag/price/v3?ids=So11111111111111111111111111111111111111112,JUPyiwrYJFskUPiHa7hkeR8VUtAeFoSYbKedZNsDvCN',
    {
      headers: {
        'x-api-key': 'your-api-key',
      },
    }
  )
).json();
console.log(JSON.stringify(price, null, 2));
```
