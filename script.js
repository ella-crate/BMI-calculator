function updateHeightValue(value) {
    document.getElementById("height-value").textContent = value;
}

function updateWeightValue(value) {
    document.getElementById("weight-value").textContent = value;
}

function calculateBMI() {
    const height = parseFloat(document.getElementById("height").value);
    const weight = parseFloat(document.getElementById("weight").value);
    const age = document.getElementById("age").value;
    const gender = document.querySelector("input[name='gender']:checked");

    if (!age || !gender || isNaN(height) || isNaN(weight) || height <= 0 || weight <= 0) {
        alert("Please fill in all fields correctly.");
        return;
    }

    const bmi = (weight / ((height / 100) ** 2)).toFixed(1);
    document.getElementById("bmi-result").textContent = bmi;

    let category = "";
    if (bmi < 18.5) {
        category = "Underweight";
    } else if (bmi < 24.9) {
        category = "Normal";
    } else if (bmi < 29.9) {
        category = "Overweight";
    } else {
        category = "Obese";
    }

    document.getElementById("bmi-category").textContent = category;  // Correction de l'ID
}
