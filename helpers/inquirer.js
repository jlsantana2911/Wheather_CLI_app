const inquirer = require('inquirer');
require('colors');

// Índice del flujo de ejecución:
// 1. inquirerMenu() muestra el menú principal.
// 2. Según la opción, se llama a leerInput(), listarlugares(),
//    confirmar() o mostrarListadoChecklist().
// 3. pausa() espera que el usuario presione Enter.
// 4. El menú vuelve a mostrarse hasta que se elige salir.

//===============================================
// Muestra el menú principal y devuelve la opción elegida.
const inquirerMenu = async() => {
    console.clear();
    console.log('=========================='.green);
    console.log('  Seleccione una opción'.white );
    console.log('==========================\n'.green);
    const { opcion } = await inquirer.prompt(preguntas);
    return opcion;
}

//===============================================
// Define las opciones disponibles en el menú principal.
const preguntas = [
    {
        type: 'list',
        name: 'opcion',
        message: '¿Qué desea hacer?',
        choices: [
            {
                value: 1 ,
                name: `${ '1.'.green } Buscar ciudad`
            },
            {
                value: 2,
                name: `${ '2.'.green } Historial`
            },

            {
                value: '0',
                name: `${ '0.'.green } Salir`
            },

        ]
    }
];


//===============================================
// Pausa la ejecución hasta que el usuario presione Enter.
const pausa = async() => {
    const question = [
        {
            type: 'input',
            name: 'enter',
            message: `Presione ${ 'enter'.green } para continuar`
        }
    ];

    console.log('\n');
    await inquirer.prompt(question);
}


//===============================================
// Solicita un texto al usuario y valida que no esté vacío.
const leerInput = async( message ) => {
    const question = [
        {
            type: 'input',
            name: 'desc',
            message,
            validate( value ) {
                if( value.length === 0 ) {
                    return 'Por favor ingrese un valor';
                }
                return true;
            }
        }
    ];
    const { desc } = await inquirer.prompt(question);
    return desc;
}

//===============================================
// Permite elegir un lugar de la lista o cancelar.
const listarlugares = async( lugares = [] ) => {

    const choices = lugares.map( (lugar, i) => {

        const idx = `${i + 1}.`.green;

        return {
            value: lugar.id,
            name:  `${ idx } ${ lugar.nombre }`
        }
    });

    choices.unshift({
        value: '0',
        name: '0.'.green + ' Cancelar'
    });

    const preguntas = [
        {
            type: 'list',
            name: 'id',
            message: 'Seleccione lugar:',
            choices
        }
    ]

    const { id } = await inquirer.prompt(preguntas);
    return id;
}

//===============================================
// Solicita confirmación al usuario y devuelve su respuesta.
const confirmar = async(message) => {

    const question = [
        {
            type: 'confirm',
            name: 'ok',
            message
        }
    ];

    const { ok } = await inquirer.prompt(question);
    return ok;
}

//===============================================
// Muestra tareas como casillas y devuelve las seleccionadas.
const mostrarListadoChecklist = async( tareas = [] ) => {

    const choices = tareas.map( (tarea, i) => {

        const idx = `${i + 1}.`.green;

        return {
            value: tarea.id,
            name:  `${ idx } ${ tarea.desc }`,
            checked: ( tarea.completadoEn ) ? true : false
        }
    });

    const pregunta = [
        {
            type: 'checkbox',
            name: 'ids',
            message: 'Selecciones',
            choices
        }
    ]

    const { ids } = await inquirer.prompt(pregunta);
    return ids;
}



module.exports = {
    inquirerMenu,
    pausa,
    leerInput,
    listarlugares,
    confirmar,
    mostrarListadoChecklist
}
