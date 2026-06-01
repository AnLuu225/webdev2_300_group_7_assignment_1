function showTab(tabId) {

    document.getElementById("weight").classList.add("hidden");
    document.getElementById("distance").classList.add("hidden");
    document.getElementById("temperature").classList.add("hidden");

    document.getElementById(tabId).classList.remove("hidden");
}

function createConverter(fromUnit, toUnit) {

    return (value) => {

        const convertSingle = (num) => {

            if (fromUnit === "kg" && toUnit === "lb")
                return num * 2.20462;

            if (fromUnit === "lb" && toUnit === "kg")
                return num * 0.453592;

            if (fromUnit === "km" && toUnit === "mi")
                return num * 0.621371;

            if (fromUnit === "mi" && toUnit === "km")
                return num * 1.60934;

            if (fromUnit === "c" && toUnit === "f")
                return (num * 9 / 5) + 32;

            if (fromUnit === "f" && toUnit === "c")
                return (num - 32) * 5 / 9;
        };

        if (Array.isArray(value)) {
            return value.map(convertSingle);
        }

        return convertSingle(value);
    };
}

const kgToLb = createConverter("kg", "lb");
const lbToKg = createConverter("lb", "kg");

const kmToMi = createConverter("km", "mi");
const miToKm = createConverter("mi", "km");

const cToF = createConverter("c", "f");
const fToC = createConverter("f", "c");

function parseInput(input) {

    if (input.includes(",")) {

        return input
            .split(",")
            .map(value => Number(value.trim()));
    }

    return Number(input);
}

function convertWeight() {

    const input =
        document.getElementById("weightInput").value;

    const direction =
        document.getElementById("weightDirection").value;

    const parsed =
        parseInput(input);

    let result;

    if (direction === "kgToLb") {
        result = kgToLb(parsed);
    } else {
        result = lbToKg(parsed);
    }

    document.getElementById("weightResult").innerText =
        JSON.stringify(result);
}

function convertDistance() {

    const input =
        document.getElementById("distanceInput").value;

    const direction =
        document.getElementById("distanceDirection").value;

    const parsed =
        parseInput(input);

    let result;

    if (direction === "kmToMi") {
        result = kmToMi(parsed);
    } else {
        result = miToKm(parsed);
    }

    document.getElementById("distanceResult").innerText =
        JSON.stringify(result);
}

function convertTemperature() {

    const input =
        document.getElementById("temperatureInput").value;

    const direction =
        document.getElementById("temperatureDirection").value;

    const parsed =
        parseInput(input);

    let result;

    if (direction === "cToF") {
        result = cToF(parsed);
    } else {
        result = fToC(parsed);
    }

    document.getElementById("temperatureResult").innerText =
        JSON.stringify(result);
}