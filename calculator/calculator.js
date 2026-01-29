function calculateBMI() {
  let height = document.getElementById("height").value;
  let weight = document.getElementById("weight").value;

  if (height === "" || weight === "") {
    alert("Please enter both height and weight");
    return;
  }

  height = height / 100;
  let bmi = weight / (height * height);
  bmi = bmi.toFixed(2);

  let status = "";

  if (bmi < 18.5) {
    status = "Underweight";
  } else if (bmi >= 18.5 && bmi < 25) {
    status = "Normal weight";
  } else if (bmi >= 25 && bmi < 30) {
    status = "Overweight";
  } else {
    status = "Obese";
  }

  document.getElementById("bmiValue").innerText = "BMI: " + bmi;
  document.getElementById("bmiStatus").innerText = status;
}
