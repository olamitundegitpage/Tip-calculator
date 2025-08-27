const bill = document.querySelector("#bill");
const people= document.querySelector("#people");
const totalResult = document.querySelector(".totalPerPerson");
const tipResult = document.querySelector(".tipPerPerson");
const customTipInput = document.querySelector(".custom_tip_percentage")
let totalPerPerson;
let tipPerPerson;

const tip_btns = document.querySelectorAll(".tip_percentage");
const reset_btn = document.querySelector(".reset");

//Event Listner for each tip button
tip_btns.forEach((tip_btn)=> {
        tip_btn.addEventListener("click", (e) =>{
            tip = e.target.value;
            calculate(tip); //pass value
        })
});

customTipInput.addEventListener("input", (e) => {
    tip = e.target.value;
    calculate(tip);
});

const calculate = (tip) => {
    const error = document.querySelector(".error");
    const billValue = bill.value.trim();
    const peopleValue = people.value.trim();

    if (!billValue || !peopleValue) {
        error.style.display = "block";
        
        setTimeout(() => {
            error.style.display = "none";
        }, 3000);
    }else{
        tipPerPerson = (parseFloat(billValue) * parseFloat(tip/100)) / parseInt(peopleValue);
        totalPerPerson =parseFloat(billValue) / parseInt(peopleValue) + tipPerPerson;

        showResult(tipPerPerson.toFixed(2), totalPerPerson.toFixed(2));
    }
};

function showResult(tip, total){
    totalResult.textContent = total;
    tipResult.textContent = tip;
};

//reset button functionality

reset_btn.addEventListener("click", () => {
    bill.value = "";
    people.value = "";
    customTipInput.value = "";
    tipResult.textContent = "0.00";
    totalResult.textContent = "0.00"
});
