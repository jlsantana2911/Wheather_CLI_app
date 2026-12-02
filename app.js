const {leerInput, inquirerMenu, pausa , listarlugares} = require('./helpers/inquirer');
require('colors');
const Busqueda = require('./models/busquedas');

const busquedas = new Busqueda();

const formatoHoraLocal = (timezone) => new Intl.DateTimeFormat('en-US', {
    timeZone: 'UTC',
    hour: 'numeric',
    minute: '2-digit',
    second: '2-digit',
    hour12: true
}).format(new Date(Date.now() + timezone * 1000));

const main = async() => {
    let opt;


    do {
        opt = await inquirerMenu();

        switch (opt) {
            case 1:
                //mostrar mensaje
                const termino = await leerInput('Ciudad: ');

                

                // Buscar los lugares
                const lugares = await busquedas.ciudad(termino);
                const idLugar = await listarlugares(lugares);
                if (idLugar === '0') continue;

                // seleccionar el lugar
                const lugarSel = lugares.find(l => l.id === idLugar);

                //grabar en DB (el lugar elegido, no lo que se escribió)
                busquedas.agregarHistorial(lugarSel.nombre);
                //console.log(lugarSel);
                console.log('\nInformacion de la ciudad'.green);
                console.log('---------------------------------'.green);
                console.log('Ciudad:', lugarSel.nombre);
                console.log('Lat:', lugarSel.lat);
                console.log('Lng:', lugarSel.lng);

                // clima buscar clima  using the selected place's latitude and longitude
                // with the OpenWeather API and class busquedas
                const clima = await busquedas.climaLugar(lugarSel.lat, lugarSel.lng);
                let Fh = ((clima.temp * 9) / 5 + 32).toFixed(2);
                // mostrar resultados
                console.log(`Temperatura ${clima.temp}`,'(°C):' .blue, `(${Fh}°F)`.green)
                console.log('Minima:', clima.min);
                console.log('Maxima:', clima.max);
                console.log('Hora local:', formatoHoraLocal(clima.timezone));
                console.log('Como esta el clima:', clima.desc.blue    );

                break;

                case 2:

                busquedas.historial.forEach((lugar, i) => {
                    const idx = `${i + 1}.`.green;
                    console.log(`${idx} ${lugar.charAt(0).toUpperCase() + lugar.slice(1)}`);
                });
            break;

        }

        await pausa();

        }while ( opt !== '0' );

}

main();