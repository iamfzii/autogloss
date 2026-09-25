// Notify Bing (which powers ChatGPT search and Microsoft Copilot) and other IndexNow
// engines that pages changed. Run after each deploy:  npm run indexnow
const KEY = '6d325e525da6b3f8518482405bffb236'
const HOST = 'autogloss.pk'

const sitemap = await (await fetch(`https://${HOST}/sitemap.xml`)).text()
const urlList = [...sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1])

const res = await fetch('https://api.indexnow.org/indexnow', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json; charset=utf-8' },
  body: JSON.stringify({ host: HOST, key: KEY, keyLocation: `https://${HOST}/${KEY}.txt`, urlList }),
})
console.log(`IndexNow: submitted ${urlList.length} URLs -> HTTP ${res.status}`)
