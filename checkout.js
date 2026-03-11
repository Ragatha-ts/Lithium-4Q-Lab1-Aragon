const QUERY = window.location.search;
const PARAMS = new URLSearchParams(QUERY);

function processData(){
    let student = PARAMS.get("student");
    document.getElementById("greetings").innerText = `Hello, ${user}`;

    let previousGrade = PARAMS.get("dairy");
    document.getElementById("dairy").innerText = `Your tentative grade is ${tentativeGrade}`;

    let tentativeGrade = PARAMS.get("meat");
    document.getElementById("meat").innerText = `Your tentative grade is ${tentativeGrade}`;
    
    let change = payment - result;

    let result = ((20)*(dairy)) + ((25)*meat);
    if (result <= payment) {
        result = document.getElementById("result").innerText = `Your change is ${change}`;
    } 
    else{
        result = "You have less money than the cost."
    }
    

}