require('dotenv').config({ quiet: true });
const fs = require('fs');



const axios = require('axios');

class Searches {
        history = [];
        dbPath = './db/database.json';

        constructor() {


            this.readDB();

        }
        //===============================================
        get mapboxParams() {
            return {
                'access_token': process.env.MAPBOX_KEY,
                'limit': 5,
                'language': 'en'
            }
        }
        //===============================================
        async city(place = '') {

            try {
                const instance = axios.create({
                    baseURL: `https://api.mapbox.com/geocoding/v5/mapbox.places/${encodeURIComponent(place)}.json`,
                    params: this.mapboxParams
                });

                const resp = await instance.get();

                return resp.data.features.map(place => ({
                    id: place.id,
                    name: place.place_name,
                    lng: place.center[0],
                    lat: place.center[1],
                }));

            } catch (error) {
                return [];
            }

        }
        //===============================================
        get openWeatherParams() {
            return {
                'appid': process.env.OPENWEATHER_KEY,
                'units': 'metric',
                'lang': 'en'

            }
        }
        //===============================================
        async placeWeather(lat, lon) {
            try {
                const instance = axios.create({
                    baseURL: 'https://api.openweathermap.org/data/2.5/weather',
                    params: {
                        ...this.openWeatherParams,
                        lat,
                        lon
                    }
                });

                const resp = await instance.get();
                //console.log('OpenWeather response:', resp.data);
                const { weather, main, timezone } = resp.data;
                return {
                    desc: weather[0].description,
                    min: main.temp_min,
                    max: main.temp_max,
                    temp: main.temp,
                    timezone
                };

            } catch (error) {
                console.error(
                    'Error querying OpenWeather:',
                    error.response?.data ?? error.message
                );
                throw error;
            }

        }

        // History
        addToHistory(place = '') {
            if (!this.history.includes(place.toLocaleLowerCase())) {

                this.history = this.history.splice(0, 9);
                this.history.unshift(place.toLocaleLowerCase());

                // Save to the DB
            }
            this.saveDB();
        }
        saveDB() {
            const payload = {
                history: this.history
            };
            fs.writeFileSync(this.dbPath, JSON.stringify(payload));
        }
        readDB() {
            if (!fs.existsSync(this.dbPath)) return;

            const info = fs.readFileSync(this.dbPath, { encoding: 'utf-8' });
            const data = JSON.parse(info);

            this.history = data.history ?? [];
        }
    }


module.exports = Searches;
