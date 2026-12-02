require('dotenv').config({ quiet: true });
const fs = require('fs');



const axios = require('axios');

class Busquedas {
        historial = [];
        dbPath = './db/database.json';

        constructor() {


            this.leerDB();

        }
        //===============================================
        get parametrosMapbox() {
            return {
                'access_token': process.env.MAPBOX_KEY,
                'limit': 5,
                'language': 'es'
            }
        }
        //===============================================
        async ciudad(lugar = '') {

            try {
                const instance = axios.create({
                    baseURL: `https://api.mapbox.com/geocoding/v5/mapbox.places/${encodeURIComponent(lugar)}.json`,
                    params: this.parametrosMapbox
                });

                const resp = await instance.get();

                return resp.data.features.map(lugar => ({
                    id: lugar.id,
                    nombre: lugar.place_name,
                    lng: lugar.center[0],
                    lat: lugar.center[1],
                }));

            } catch (error) {
                return [];
            }

        }
        //===============================================
        get OpenWeatherParams() {
            return {
                'appid': process.env.OPENWEATHER_KEY,
                'units': 'metric',
                'lang': 'es'

            }
        }
        //===============================================
        async climaLugar(lat, lon) {
            try {
                const instance = axios.create({
                    baseURL: 'https://api.openweathermap.org/data/2.5/weather',
                    params: {
                        ...this.OpenWeatherParams,
                        lat,
                        lon
                    }
                });

                const resp = await instance.get();
                //console.log('Respuesta de OpenWeather:', resp.data);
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
                    'Error al consultar OpenWeather:',
                    error.response?.data ?? error.message
                );
                throw error;
            }

        }

        //historial
        agregarHistorial(lugar = '') {
            if (!this.historial.includes(lugar.toLocaleLowerCase())) {

                this.historial = this.historial.splice(0, 9);
                this.historial.unshift(lugar.toLocaleLowerCase());

                //grabar en DB
            }
            this.guardarDB();
        }
        guardarDB() {
            const payload = {
                historial: this.historial
            };
            fs.writeFileSync(this.dbPath, JSON.stringify(payload));
        }
        leerDB() {
            if (!fs.existsSync(this.dbPath)) return;

            const info = fs.readFileSync(this.dbPath, { encoding: 'utf-8' });
            const data = JSON.parse(info);

            this.historial = data.historial;
        }
    }


module.exports = Busquedas;

