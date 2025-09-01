function checkAnswer(choice) {
    let resultText = "";
   if  (choice === "Accra") {
    
    resultText = "Correct! Accra is the capital of Ghana"


   } else {
    resultText = "Wrong answer. Try again.";

   }
   document.getElementById("result").textContent = resultText;
}u