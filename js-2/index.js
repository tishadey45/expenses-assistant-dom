// gating all the value *****************************************************
    // const income = parseFloat(document.getElementById("income").value);
    // const software =parseFloat( document.getElementById("software").value);
    // const courses = parseFloat(document.getElementById("courses").value);
    // const internet = parseFloat(document.getElementById("internet").value);
    

// add event listener for calculate button *****************************************************
const calculateButton=document.getElementById("calculate");
// console.log(calculateButton);
calculateButton.addEventListener("click",function(){
     const income = parseFloat(document.getElementById("income").value);
    const software =parseFloat( document.getElementById("software").value);
    const courses = parseFloat(document.getElementById("courses").value);
    const internet = parseFloat(document.getElementById("internet").value);
    // console.log({income,software,courses,internet});
    const totalExpenses =software + courses + internet;
    // console.log(totalExpenses);
    const balance = income - totalExpenses;
    // console.log({totalExpenses,balance});
    const totalExpensesElement =document.getElementById("total-expenses");
    totalExpensesElement.innerText = totalExpenses.toFixed(2);
    const balanceElement = document.getElementById("balance");
    balanceElement.innerText = balance.toFixed(2);

    const result = document.getElementById("results");
    result.classList.remove("hidden");
})

// add event listener for savings calculate button ************************************************************
const calculateSavingsButton = document.getElementById("calculate-savings")
calculateSavingsButton.addEventListener("click",function(){
    const savingPercentage = parseFloat(document.getElementById('savings').value)
    // console.log(savingPercentage);
     const income = parseFloat(document.getElementById("income").value);
    const software =parseFloat( document.getElementById("software").value);
    const courses = parseFloat(document.getElementById("courses").value);
    const internet = parseFloat(document.getElementById("internet").value);
     const totalExpenses =software + courses + internet;
      const balance = income - totalExpenses;

      const savingAmount =(savingPercentage * balance)/ 100;

      const remainingBalance = balance - savingAmount;
    //   console.log(savingAmount);
      const savingElement = document.getElementById("savings-amount");
      savingElement.innerText = savingAmount.toFixed(2);

      const remainingElement = document.getElementById("remaining-balance");
      remainingElement.innerText = remainingBalance.toFixed(2);
})