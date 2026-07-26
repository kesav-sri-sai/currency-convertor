const BASE_URL =
    "https://cdn.jsdelivr.net/npm/@fawazahmed0/currency-api@latest/v1/currencies/usd.json"

import { countryList } from "./country.js";
let fromCountries = document.querySelector("#from-countries");
let toCountries = document.querySelector("#to-countries");
let inputTextField = document.querySelector("#inputAmount");
let displayBox = document.querySelector(".currency-converter");
for (let country in countryList) {

    let newOption = document.createElement("option");
    newOption.innerText = country;
    newOption.value = countryList[country];
    if (country === "USD") {
        newOption.selected = true;
    }
    fromCountries.append(newOption);

    let newOption1 = document.createElement("option");
    newOption1.innerText = country;
    newOption1.value = countryList[country];
    if (country === "INR") {
        newOption1.selected = true;
    }
    toCountries.append(newOption1);
}
const fromCountryLogo = document.getElementById('fromCountryLogo');
const toCountryLogo = document.getElementById('toCountryLogo');

// Update flag logos dynamically:
fromCountries.addEventListener("change", () => {
    // updateFlag(fromCountries.value, fromCountryLogo);
    fromCountryLogo.src = `https://flagsapi.com/${fromCountries.value}/flat/64.png`;
})

toCountries.addEventListener("change", () => {
    // updateFlag(toCountries.value, toCountryLogo);
    toCountryLogo.src = `https://flagsapi.com/${toCountries.value}/flat/64.png`
})

let btn = document.querySelector("#submit-btn");
btn.addEventListener("click", getExchangeRate);
async function getExchangeRate() {
    let displayResult = document.querySelector(".result");

    let fromCountry = fromCountries.options[fromCountries.selectedIndex].text;
    let toCountry = toCountries.options[toCountries.selectedIndex].text
    try {
        const URL = `https://cdn.jsdelivr.net/npm/@fawazahmed0/currency-api@latest/v1/currencies/${fromCountry.toLowerCase()}.json`;
        let response = await fetch(URL);
        let data = await response.json();


        let conversionValue = inputTextField.value * (data[fromCountry.toLowerCase()][toCountry.toLowerCase()]);
        conversionValue = conversionValue.toFixed(2);

        displayResult.innerText = `${inputTextField.value} ${fromCountry} = ${conversionValue} ${toCountry}`;

    }
    catch (error) {
        displayResult.innerText = `Something went wrong. Please try again later.`;

    }


}
let swapBtn = document.querySelector("i");
swapBtn.addEventListener("click", () => {
    let country = toCountries.value;
    toCountries.value = fromCountries.value;
    fromCountries.value = country;

    // updateFlag(fromCountries.value, fromCountryLogo);
    // updateFlag(toCountries.value, toCountryLogo);
    fromCountries.dispatchEvent(new Event("change"));
    toCountries.dispatchEvent(new Event("change"));



})


