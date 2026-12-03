const inquirer = require('inquirer');
require('colors');

// Execution flow:
// 1. inquirerMenu() shows the main menu.
// 2. Depending on the option, readInput(), listPlaces(),
//    confirm() or showChecklist() is called.
// 3. pause() waits for the user to press Enter.
// 4. The menu is shown again until the user chooses to exit.

//===============================================
// Shows the main menu and returns the chosen option.
const inquirerMenu = async() => {
    console.clear();
    console.log('=========================='.green);
    console.log('  Select an option'.white );
    console.log('==========================\n'.green);
    const { option } = await inquirer.prompt(questions);
    return option;
}

//===============================================
// Defines the options available in the main menu.
const questions = [
    {
        type: 'list',
        name: 'option',
        message: 'What would you like to do?',
        choices: [
            {
                value: 1 ,
                name: `${ '1.'.green } Search city`
            },
            {
                value: 2,
                name: `${ '2.'.green } History`
            },

            {
                value: '0',
                name: `${ '0.'.green } Exit`
            },

        ]
    }
];


//===============================================
// Pauses execution until the user presses Enter.
const pause = async() => {
    const question = [
        {
            type: 'input',
            name: 'enter',
            message: `Press ${ 'enter'.green } to continue`
        }
    ];

    console.log('\n');
    await inquirer.prompt(question);
}


//===============================================
// Asks the user for text and checks it isn't empty.
const readInput = async( message ) => {
    const question = [
        {
            type: 'input',
            name: 'desc',
            message,
            validate( value ) {
                if( value.length === 0 ) {
                    return 'Please enter a value';
                }
                return true;
            }
        }
    ];
    const { desc } = await inquirer.prompt(question);
    return desc;
}

//===============================================
// Lets the user pick a place from the list or cancel.
const listPlaces = async( places = [] ) => {

    const choices = places.map( (place, i) => {

        const idx = `${i + 1}.`.green;

        return {
            value: place.id,
            name:  `${ idx } ${ place.name }`
        }
    });

    choices.unshift({
        value: '0',
        name: '0.'.green + ' Cancel'
    });

    const questions = [
        {
            type: 'list',
            name: 'id',
            message: 'Select a place:',
            choices
        }
    ]

    const { id } = await inquirer.prompt(questions);
    return id;
}

//===============================================
// Asks the user for confirmation and returns the answer.
const confirm = async(message) => {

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
// Shows tasks as checkboxes and returns the selected ones.
const showChecklist = async( tasks = [] ) => {

    const choices = tasks.map( (task, i) => {

        const idx = `${i + 1}.`.green;

        return {
            value: task.id,
            name:  `${ idx } ${ task.desc }`,
            checked: ( task.completedAt ) ? true : false
        }
    });

    const question = [
        {
            type: 'checkbox',
            name: 'ids',
            message: 'Select',
            choices
        }
    ]

    const { ids } = await inquirer.prompt(question);
    return ids;
}



module.exports = {
    inquirerMenu,
    pause,
    readInput,
    listPlaces,
    confirm,
    showChecklist
}
