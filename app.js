const { readInput, inquirerMenu, pause, listPlaces } = require('./helpers/inquirer');
require('colors');
const Searches = require('./models/searches');

const searches = new Searches();

const formatLocalTime = (timezone) => new Intl.DateTimeFormat('en-US', {
    timeZone: 'UTC',
    hour: 'numeric',
    minute: '2-digit',
    second: '2-digit',
    hour12: true
}).format(new Date(Date.now() + timezone * 1000));

// Rewrites the "Local time" line every second without touching pause()'s prompt.
// From the prompt line, "Local time" is 4 lines up:
// "Weather", pause()'s 2 blank lines, and the prompt itself.
const LINES_ABOVE_PROMPT = 4;

const startClock = (timezone) => {
    if (!process.stdout.isTTY) return null;

    return setInterval(() => {
        process.stdout.write(
            '\x1b7' +                              // save cursor position
            `\x1b[${LINES_ABOVE_PROMPT}A` +        // move up to the time line
            '\r\x1b[2K' +                          // clear that line
            `Local time: ${formatLocalTime(timezone)}` +
            '\x1b8'                                // back to the prompt
        );
    }, 1000);
};

const main = async() => {
    let opt;


    do {
        opt = await inquirerMenu();

        switch (opt) {
            case 1:
                // Ask for the city
                const term = await readInput('City: ');



                // Search for matching places
                const places = await searches.city(term);
                const placeId = await listPlaces(places);
                if (placeId === '0') continue;

                // Pick the selected place
                const selectedPlace = places.find(p => p.id === placeId);

                // Save to the DB (the chosen place, not what was typed)
                searches.addToHistory(selectedPlace.name);
                //console.log(selectedPlace);
                console.log('\nCity information'.green);
                console.log('---------------------------------'.green);
                console.log('City:', selectedPlace.name);
                console.log('Lat:', selectedPlace.lat);
                console.log('Lng:', selectedPlace.lng);

                // Get the weather using the selected place's latitude and longitude
                // with the OpenWeather API and the Searches class
                const weather = await searches.placeWeather(selectedPlace.lat, selectedPlace.lng);
                let fahrenheit = ((weather.temp * 9) / 5 + 32).toFixed(2);
                // Show the results
                console.log(`Temperature ${weather.temp}`,'(°C):' .blue, `(${fahrenheit}°F)`.green)
                console.log('Min:', weather.min);
                console.log('Max:', weather.max);
                console.log('Local time:', formatLocalTime(weather.timezone));
                console.log('Weather:', weather.desc.blue    );

                // Update "Local time" every second while waiting for Enter
                const clock = startClock(weather.timezone);
                await pause();
                clearInterval(clock);
                continue;

                case 2:

                searches.history.forEach((place, i) => {
                    const idx = `${i + 1}.`.green;
                    console.log(`${idx} ${place.charAt(0).toUpperCase() + place.slice(1)}`);
                });
            break;

        }

        await pause();

        }while ( opt !== '0' );

}

main();
