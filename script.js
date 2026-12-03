const display = document.querySelector('.display');
const clearbtn = document.querySelector('.btn-clear');
const btnBackspace = document.querySelector('.btn-backspace');
const btnEqual = document.querySelector('.btn-equal');



clearbtn.addEventListener('click', () => {
    display.value = '';
});


btnBackspace.addEventListener('click', () => {
    display.value = display.value.slice(0, -1);
});

btnEqual.addEventListener('click', () => {
    try {
        display.value = eval(display.value)
    } catch (error) {
        display.value = 'Error';
    }
});

function insertToDisplay(data){
    display.value += data;
}