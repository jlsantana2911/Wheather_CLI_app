# 05-clima-app — Weather CLI

A command-line weather app built with Node.js. Type the name of a city, pick the right match from a list, and the app shows:

- the place's full name and coordinates (latitude / longitude)
- the current temperature in °C and °F, plus the day's min and max
- a short description of the weather (e.g. "light rain")
- the city's local time, which updates every second while the result is on screen

It also keeps a **history** of your last 10 searches, saved in `db/database.json`.

![The app showing the weather in Santo Domingo](Screenshot.png)

## How it works

1. You type a city name.
2. The app sends it to the **Mapbox Geocoding API**, which returns up to 5 matching places with their coordinates.
3. You choose one, and the app sends its coordinates to the **OpenWeather Current Weather API**, which returns the weather.

Built with [inquirer](https://www.npmjs.com/package/inquirer) (interactive menus), [axios](https://www.npmjs.com/package/axios) (HTTP requests), [dotenv](https://www.npmjs.com/package/dotenv) (reads the API keys from `.env`) and [colors](https://www.npmjs.com/package/colors) (colored output).

## API keys you need

The app calls two services, so you need one key for each:

| Variable in `.env` | Service                                    | Used for                                          |
| ------------------ | ------------------------------------------ | ------------------------------------------------- |
| `MAPBOX_KEY`       | [Mapbox](https://www.mapbox.com/)          | Finding cities and their coordinates              |
| `OPENWEATHER_KEY`  | [OpenWeather](https://openweathermap.org/) | Getting the current weather for those coordinates |

Both services have free plans that are more than enough for this app.

### Mapbox key — step by step

1. Go to [mapbox.com](https://www.mapbox.com/) and click **Sign up** to create a free account, then confirm your email.
2. Sign in to the Mapbox console at [console.mapbox.com](https://console.mapbox.com/).
3. Open the **Access tokens** page: [console.mapbox.com/account/access-tokens](https://console.mapbox.com/account/access-tokens/).
4. At the top of the list you'll see your **Default public token**. It starts with `pk.`
5. Click the copy button next to it. That value is your `MAPBOX_KEY`.

The default public token is enough; you don't need to create a new one.

### OpenWeather key — step by step

1. Create a free account at [home.openweathermap.org/users/sign_up](https://home.openweathermap.org/users/sign_up).
2. Confirm your email. OpenWeather also sends your API key in that confirmation email.
3. Or, once signed in, open the **API keys** tab of your account: [home.openweathermap.org/api_keys](https://home.openweathermap.org/api_keys).
4. Copy the key shown under **Key**. That value is your `OPENWEATHER_KEY`.

The app uses the Current Weather API, which is included in OpenWeather's free plan. A brand-new key can take a while to start working. If you get a `401 Invalid API key` error right after signing up, wait a bit and try again.

## Setup

You need [Node.js](https://nodejs.org/) installed.

1. Clone the repo and install the dependencies:

   ```sh
   git clone https://github.com/jlsantana2911/05-clima-app.git
   cd 05-clima-app
   npm install
   ```

2. Create your `.env` file from the example:

   ```sh
   cp ".env example" .env
   ```

3. Open `.env` and replace the placeholders with your two keys:

   ```
   MAPBOX_KEY=pk.your_mapbox_token
   OPENWEATHER_KEY=your_openweather_key
   ```

   `.env` is listed in `.gitignore`, so your keys never get committed. Don't share this file.

4. Start the app:

   ```sh
   npm start
   ```

## Using the app

Move with the arrow keys and press Enter to choose:

- **1. Search city** — type a city, pick a result, see the weather. Press Enter to go back to the menu.
- **2. History** — list your last 10 searches.
- **0. Exit** — close the app.

## Project structure

```
app.js               main menu and screen output
models/searches.js   Mapbox and OpenWeather calls, search history
helpers/inquirer.js  menus and prompts
db/database.json     saved search history
.env example         template for your .env file
```
