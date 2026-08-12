let count = 0;
let countDisplay = document.getElementById("count");
let increaseButton = document.getElementById("increase");
let decreaseButton = document.getElementById("decrease");
let resetButton = document.getElementById("reset");

increaseButton.addEventListener("click",function(){
    count++;
    countDisplay.textContent = count;
});
decreaseButton.addEventListener("click",function(){
    count--;
    countDisplay.textContent = count;
});
resetButton.addEventListener("click",function(){
    count=0;
    countDisplay.textContent = count;
});