/*
1 meter = 3.281 feet
1 liter = 0.264 gallon
1 kilogram = 2.204 pound
*/

// 20 meters = 65.616 feet | 20 feet = 6.096 meters
// 20 liters = 5.284 gallons | 20 gallons = 75.708 liters
// 20 kilos = 44.092 pounds | 20 pounds = 9.072 kilos

const btnEl = document.querySelector(".button-convert");
const contentElOne = document.querySelector(".outcome-length");
const contentElTwo = document.querySelector(".outcome-volume");
const contentElThree = document.querySelector(".outcome-mass");
const inputEl = document.querySelector(".input-section");

btnEl.addEventListener("click", function() {
    if(inputEl.value === "") {
    } else {
        const inputValue = Number(inputEl.value);
        const resultLength =
            `${inputValue} meters = 
        ${(inputValue * 3.281).toFixed(3)} feet | 
        ${inputValue} feet = 
        ${(inputValue / 3.281).toFixed(3)} meters`;
        contentElOne.textContent = resultLength;

        const resultVolume =
            `${inputValue} liters = 
        ${(inputValue * 0.264).toFixed(3)} gallons | 
        ${inputValue} gallons = 
        ${(inputValue / 0.264).toFixed(3)} liters`;
        contentElTwo.textContent = resultVolume

        const resultMass =
            `${inputValue} kilos = 
        ${(inputValue * 2.204).toFixed(3)} pounds | 
        ${inputValue} pounds = 
        ${(inputValue / 2.204).toFixed(3)} kilos`;
        contentElThree.textContent = resultMass

        inputEl.value = ""
    }

})


