# api-hub

A searchable directory of **108 verified public and developer APIs** across **20 categories**—with authentication details, browser CORS status, copyable `fetch()` snippets, and a built-in live JSON tester.

Built by **Ritu Raj (Yash · [@yashrazz.dev](https://yashrazz-dev.web.app))**.

**[Open Live API Hub →](https://yashrazz2.github.io/api-hub/)**

## Categories Included (20)

| Category | Count | Examples |
| :--- | :---: | :--- |
| **AI & LLMs** | 6 | Google Gemini, OpenAI, Anthropic Claude, Groq, Mistral, Hugging Face |
| **Auth & Databases** | 6 | Supabase, Firebase, Clerk, Appwrite, Turso, Upstash Redis |
| **Payments & E-Commerce** | 5 | Razorpay, Stripe, PayPal, Lemon Squeezy, Fake Store API |
| **Weather** | 5 | Open-Meteo, Open-Meteo Air Quality, OpenWeatherMap, WeatherAPI, 7Timer! |
| **Maps & Geocoding** | 6 | Nominatim (OSM), REST Countries, Zippopotam, Photon, ipapi.co, OSRM |
| **Anime & Manga** | 6 | Jikan (MAL), AniList GraphQL, Kitsu, Nekos.best, Waifu.pics, trace.moe |
| **Movies & TV** | 5 | TMDB, TVMaze, OMDb, Studio Ghibli, Trakt |
| **Music & Audio** | 5 | iTunes Search, MusicBrainz, Spotify Web, LRCLIB Lyrics, Freesound |
| **Finance & Currency** | 5 | Frankfurter Forex, ExchangeRate-API, Alpha Vantage, Finnhub, Twelve Data |
| **Cryptocurrency** | 5 | CoinGecko, CoinCap, CoinPaprika, Coinbase Rates, mempool.space |
| **Science & Space** | 6 | NASA Open APIs, SpaceX, Spaceflight News, Sunrise-Sunset, USGS Earthquake, GBIF |
| **Books & Literature** | 5 | Open Library, Gutendex, Google Books, Free Dictionary, Datamuse |
| **News & Knowledge** | 5 | Wikipedia REST, Hacker News, DEV.to, The Guardian, GNews |
| **Developer Tools** | 6 | GitHub REST, npm Registry, PyPI JSON, Shields.io, QR Server, jsDelivr |
| **Email, SMS & Push** | 5 | Resend, Brevo, EmailJS, ntfy, Twilio |
| **Cloud Storage & Media** | 5 | Cloudinary, UploadThing, Unsplash, Pexels, Lorem Picsum |
| **Games & Trivia** | 6 | PokéAPI, Open Trivia DB, Chess.com, RAWG, Advice Slip, JokeAPI |
| **Food, Recipes & Health** | 5 | TheMealDB, TheCocktailDB, Open Food Facts, Spoonacular, openFDA |
| **Animals & Nature** | 5 | Dog CEO, Cat Facts, The Cat API, RandomFox, iNaturalist |
| **Mock & Test Data** | 6 | JSONPlaceholder, DummyJSON, Random User, httpbin, Postman Echo, DiceBear |

## Run Locally

Because the directory loads data via `fetch()`, run a local static server from the project root:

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