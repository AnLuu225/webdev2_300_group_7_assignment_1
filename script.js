// kg to LB is r to l
const header2 = document.getElementById("header2");
const conversionDirectionSel = document.getElementById("conversionDirection");
const conversionDirectionRL = document.getElementById("rToL");
const conversionDirectionLR = document.getElementById("lToR");

const input = document.getElementById("input");
const result = document.getElementById("result");

let currentTab = "Weight";

// All Worded Conversions
const conversions = {
    Weight: ["Kilograms", "Pounds", [(num) => {return num * 2.20462262}, (num) => {return num / 2.20462262}]],
    Distance: ["Miles", "Kilometers", [(num) => {return num * 1.609344}, (num) => {return num / 1.609344}]],
    Temperature: ["Fahrenheit", "Celsius", [(num) => {return (num - 32) * (5/9)}, (num) => {return(num * (9/5)) + 32}]],
};

function showTab(tabId) {
    header2.innerText = tabId + " Converter";
    conversionDirectionLR.innerText = conversions[tabId][0] + " → " + conversions[tabId][1];
    conversionDirectionRL.innerText = conversions[tabId][1] + " → " + conversions[tabId][0];

    currentTab = tabId;
}

function conversionFunction(from, to) {
    const parsed = parseInput(input.value);

    const bro = (arr) => { 
        const valuesArray = [];

        console.log(arr);
        if (from == conversions[currentTab][0] && to == conversions[currentTab][1]) {
            
            if (Array.isArray(arr)) {
                for (let i=0; i < arr.length; i++) {
                    valuesArray.push(conversions[currentTab][2][0](arr[i]));
                }
            } else {
                valuesArray.push(conversions[currentTab][2][0](arr));
            }
            
            return valuesArray;

        } else {

            if (Array.isArray(arr)) {
                for (let i=0; i < arr.length; i++) {
                    valuesArray.push(conversions[currentTab][2][1](arr[i]));
                }
            } else {
                valuesArray.push(conversions[currentTab][2][1](arr));
            }
            
            return valuesArray;
        }
    }
    
    return bro(parsed);
}

/* 
3.	Create a higher-order JavaScript function that takes in two parameters: 
•	The unit of measurement to convert from
•	The unit of measurement to convert to
The function should return a conversion function that uses arrow notation to perform
 the conversion. The conversion function should take in a single value or an array 
 of values and return the converted value or array of converted values.
*/

function parseInput(input, text = ",") {

    if (input.includes(text)) {
        if (text != ",") {
            return input 
                .split(text)
                .map(value=> String(value.trim()));
        }
        return input
            .split(text)
            .map(value => Number(value.trim()));
    } 

    return input;
}

function convert() {

    const getDir = parseInput(
        document.getElementById(conversionDirectionSel.value).innerText, "→"
    );

    result.innerText = `Your value(s) for ${currentTab} are:  ${JSON.stringify(conversionFunction(getDir[0], getDir[1]))}`;

}
