/*
1 meter = 3.281 feet
1 liter = 0.264 gallon
1 kilogram = 2.204 pound
*/

// 20 meters = 65.616 feet | 20 feet = 6.096 meters
// 20 liters = 5.284 gallons | 20 gallons = 75.708 liters
// 20 kilos = 44.092 pounds | 20 pounds = 9.072 kilos

const convertBtn = document.querySelector(".convert-btn");
const contentElOne = document.querySelector(".outcome-length");
const contentElTwo = document.querySelector(".outcome-volume");
const contentElThree = document.querySelector(".outcome-mass");
const inputEl = document.querySelector(".input-section");

const meterToFeet =  3.281
const literToGallon =  0.264
const kiloToPound =  2.204

convertBtn.addEventListener("click", function() {
    if(inputEl.value === "") {
    } else {
        const baseValue = Number(inputEl.value);

        contentElOne.textContent = `${baseValue} meters = 
        ${(baseValue * 3.281).toFixed(3)} feet | 
        ${baseValue} feet = 
        ${(baseValue / 3.281).toFixed(3)} meters`;

        contentElTwo.textContent = `${baseValue} liters = 
        ${(baseValue * 0.264).toFixed(3)} gallons | 
        ${baseValue} gallons = 
        ${(baseValue / 0.264).toFixed(3)} liters`;

        contentElThree.textContent = `${baseValue} kilos = 
        ${(baseValue * 2.204).toFixed(3)} pounds | 
        ${baseValue} pounds = 
        ${(baseValue / 2.204).toFixed(3)} kilos`;

        inputEl.value = ""
    }

})


