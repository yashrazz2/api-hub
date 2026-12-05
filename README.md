# api-hub

A searchable directory of verified public and developer APIs across 12 categories—with authentication details, browser CORS status, copyable `fetch()` snippets, and a built-in live JSON tester.

Built by **Ritu Raj (Yash · [@yashrazz.dev](https://yashrazz-dev.web.app))**.

**[Open Live API Hub →](https://yashrazz2.github.io/api-hub/)**

## Categories Included

| Category | Examples |
| :--- | :--- |
| **AI & LLMs** | Google Gemini, OpenAI, Groq, Hugging Face |
| **Auth, DB & BaaS** | Supabase, Firebase, Clerk, Appwrite |
| **Payments & Commerce** | Razorpay, Stripe, PayPal, Fake Store API |
| **Weather, Maps & Geo** | Open-Meteo, REST Countries, Nominatim, Zippopotam |
| **Anime, Movies & TV** | Jikan (MAL), AniList GraphQL, TMDB, TVMaze |
| **Finance & Crypto** | Frankfurter Forex, CoinGecko, CoinCap, Alpha Vantage |
| **Science & Space** | NASA Open APIs, SpaceX, PokéAPI, Sunrise-Sunset |
| **Books, Words & News** | Open Library, Wikipedia REST, Free Dictionary, Hacker News |
| **Dev Tools & Git** | GitHub REST, npm Registry, Shields.io, QR Server |
| **Email, Storage & Push** | Resend, Cloudinary, Brevo, ntfy |
| **Games, Trivia & Fun** | Open Trivia DB, Advice Slip, Dog CEO, JokeAPI |
| **Mock & Test Data** | JSONPlaceholder, DummyJSON, Random User, httpbin |

## Run Locally

Because the directory loads `data/*.json` via `fetch()`, run a local static server from the project root:

    npx serve .

Or open the folder in VS Code and click **Go Live** (Live Server extension).

## Structure

    api-hub/
    ├── index.html
    ├── README.md
    ├── LICENSE
    ├── .gitignore
    ├── assets/
    │   └── icons/          # Lottie UI icons (.json)
    ├── css/
    │   ├── tokens.css
    │   └── style.css
    ├── js/
    │   ├── icons.js
    │   ├── utils.js
    │   └── app.js
    └── data/
        ├── categories.json
        └── apis.json

## License

MIT