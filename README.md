# QAZAQ AI — 0 ₸ бастау нұсқасы 🇰🇿

Бұл нұсқа OpenAI API кілтін немесе ақылы API-ды пайдаланбайды. Cloudflare Workers AI-дың тегін күндік квотасын қолданады.

## Тегін жұмыс істеу шегі
Cloudflare Workers AI Free жоспарында күніне 10 000 Neurons квотасы бар (қолданыстағы ресми тарифті тексеріңіз). Бұл шексіз тегін қызмет емес: квота біткенде келесі тәуліктік жаңаруға дейін сұраулар тоқтауы мүмкін. Модель мен сұрау ұзындығына қарай қанша хабарлама сыятыны өзгереді.

## 1. Қажетті құралдар
Компьютерге Node.js LTS орнатыңыз. Содан кейін терминалда:
```bash
npm install -g wrangler
```
Cloudflare аккаунтын тегін ашыңыз: https://dash.cloudflare.com/sign-up

## 2. AI серверін орналастыру
```bash
cd worker
wrangler login
wrangler deploy
```
`wrangler.toml` файлындағы `AI` binding Workers AI қызметін қосады. Deploy соңында Worker URL шығады.

Егер `@cf/meta/llama-3.1-8b-instruct` моделі аккаунтта қолжетімсіз болса, Cloudflare Workers AI модель каталогынан қолжетімді нұсқаны таңдап, `worker/src/index.js` ішіндегі модель атауын ауыстырыңыз.

## 3. Сайтты серверге қосу
`public/index.html` ішіндегі:
```js
const API_URL="https://YOUR-WORKER.workers.dev/chat";
```
мәнін өз Worker мекенжайыңызбен ауыстырыңыз. Мысалы:
```js
const API_URL="https://qazaq-ai-api.username.workers.dev/chat";
```

## 4. Cloudflare Pages-ке сайтты шығару
Жобаның түбір бумасында:
```bash
npx wrangler pages project create qazaq-ai
npx wrangler pages deploy public --project-name qazaq-ai
```
Команда соңында берілген `pages.dev` мекенжайынан сайтты ашыңыз.

## 5. Android-қа орнату
Сайтты Android Chrome браузерінде HTTPS арқылы ашыңыз → мәзір (⋮) → **Install app / Add to Home screen**. Бұл PWA нұсқасын телефонға орнатады. Кейін қажет болса APK қаптамасын жасаймыз.

## Қауіпсіздік және жариялау
Бұл — MVP прототипі. Қоғамға ашық жарияламас бұрын:
- CORS-тағы `*` орнына өз `pages.dev` доменіңізді қойыңыз.
- Rate limit және abuse қорғанысын қосыңыз.
- Қолданушылардың жеке чаттарын сақтамас бұрын Authentication және Firestore қауіпсіздік ережелерін жасаңыз.
- Құпиялық саясаты мен пайдалану шарттарын қосыңыз.
- Cloudflare жоспары мен AI квотасын Dashboard-та тексеріңіз.

## Нақты шектеу
Хостинг пен AI квотасы тегін деңгейде. Бірақ тәуліктік лимит, rate limit және қолжетімділік шектеулері бар. Көп қолданушыға арналған үздіксіз GPT деңгейіндегі қызметті тұрақты түрде 0 ₸-ге ұсынуға кепілдік жоқ.
