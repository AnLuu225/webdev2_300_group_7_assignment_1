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
    Weight: ["Kilogram", "Pound", 2.20462262],
    Distance: ["Miles", "Kilometer", 1.609344],
    Temperature: ["Fahrenheit", "Celsius", [(num) => {return (num - 32) * (5/9)}, (num) => {return(num * (9/5)) + 32}]],
};

function showTab(tabId) {
    header2.innerText = tabId + " Converter";
    conversionDirectionLR.innerText = conversions[tabId][0] + " → " + conversions[tabId][1];
    conversionDirectionRL.innerText = conversions[tabId][1] + " → " + conversions[tabId][0];

    currentTab = tabId;
}

function lToR(arr) {
    const valuesArray = [];

    if (currentTab == "Temperature") {
        if (Array.isArray(arr)) {
            for (let i=0; i < arr.length; i++) {
                valuesArray.push(conversions["Temperature"][2][0](arr[i]));
            }
        } else {
            valuesArray.push(conversions["Temperature"][2][0](arr));
        }
    } else {
        if(Array.isArray(arr)){
            for (let i=0; i < arr.length; i++) {
                valuesArray.push(arr[i] * conversions[currentTab][2]);
            }
        } else {
            valuesArray.push(arr / conversions[currentTab][2]);
        }
    }
    return valuesArray;
}

function rToL(arr) {
    const valuesArray = [];

    if (currentTab == "Temperature") {
        if (Array.isArray(arr)) {
            for (let i=0; i < arr.length; i++) {
                valuesArray.push(conversions["Temperature"][2][1](arr[i]));
            }
        } else {
            valuesArray.push(conversions["Temperature"][2][1](arr));
        }
    } else {
        if (Array.isArray(arr)){
            for (let i=0; i < arr.length; i++) {
                valuesArray.push(arr[i] / conversions[currentTab][2]);
            }
        } else {
            valuesArray.push(arr / conversions[currentTab][2]);
        }
    }
    return valuesArray;
}

function parseInput(input) {

    if (input.includes(",")) {

        return input
            .split(",")
            .map(value => Number(value.trim()));
    } 

    return input;
}

function convert() {

    const parsed = parseInput(input.value);

    if (conversionDirectionSel.value === "lToR") {
        result.innerText = `Your value(s) for ${currentTab} are:  ${JSON.stringify(lToR(parsed))}`;
    } else {
        result.innerText = `Your value(s) for ${currentTab} are:  ${JSON.stringify(rToL(parsed))}`;
    }
}
