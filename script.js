function calculateBMI(){

    let height = document.getElementById("height").value;
    let weight = document.getElementById("weight").value;

    if(height === "" || weight === ""){
        alert("Please enter height and weight");
        return;
    }

    height = height / 100; 
    let bmi = (weight / (height * height)).toFixed(1);

    document.getElementById("bmiValue").innerText = bmi;
    document.getElementById("resultText").innerText = "Your BMI is " + bmi;

    let category = "";
    let color = "";
    let degree = (bmi / 40) * 360; // max scale 40 BMI

    if(bmi < 18.5){
        category = "Underweight";
        color = "#00bcd4";
    }
    else if(bmi < 24.9){
        category = "Normal Weight";
        color = "#4caf50";
    }
    else if(bmi < 29.9){
        category = "Overweight";
        color = "#ff9800";
    }
    else{
        category = "Obese";
        color = "#f44336";
    }

    document.getElementById("categoryText").innerText = category;
    document.getElementById("categoryText").style.color = color;

    document.getElementById("circle").style.background =
        `conic-gradient(${color} ${degree}deg, #e6e6e6 ${degree}deg)`;
}
