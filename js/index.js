//getting all the value
// const income = parseFloat(document.getElementById("income").value);
    // const software = parseFloat(document.getElementById("software").value);
    // const courses = parseFloat(document.getElementById("courses").value);
    // const internet = parseFloat(document.getElementById("internet").value);





const calculateButton = document.getElementById('calculate');
calculateButton.addEventListener("click",function(){
    // const income = document.getElementById('income').value;
       const income = parseFloat(document.getElementById("income").value);
    const software = parseFloat(document.getElementById("software").value);
    const courses = parseFloat(document.getElementById("courses").value);
    const internet = parseFloat(document.getElementById("internet").value);
    
    
    // console.log(income,software,courses,internet);
    // console.log("tisha");    
    const totalExpenses = software + courses + internet;
    const balance = income - totalExpenses;
    // console.table({totalExpenses,income});
    const totalExpensesElement = document.getElementById("total-expenses");
    totalExpensesElement.innerText = totalExpenses.toFixed(2);


    const balanceElement = document.getElementById("balance");
    balanceElement.innerText = balance.toFixed(2);

    const result = document.getElementById("results");
    result.classList.remove("hidden");
})


const calculateSavingsButton = document.getElementById("calculate-savings");
calculateSavingsButton.addEventListener("click",function () {
console.log('test');
    // const savingPercentage = document.getElementById("savings").value;
    const savingPercentage = parseFloat(document.getElementById("savings").value);
const income = parseFloat(document.getElementById("income").value);
    const software = parseFloat(document.getElementById("software").value);
    const courses = parseFloat(document.getElementById("courses").value);
    const internet = parseFloat(document.getElementById("internet").value);
    

    // console.log(savingPercentage);

    const totalExpenses = software + courses + internet;
    const balance = income - totalExpenses;

    const savingAmount = (savingPercentage * balance) / 100;
    // console.log(savingAmount);

const remainingBalance = balance-savingAmount

    const savingElement = document.getElementById('savings-amount')
    savingElement.innerText = savingAmount.toFixed(2)
    
    const remainingElement = document.getElementById('remaining-balance')
    remainingElement.innerText = remainingBalance.toFixed(2);
}) 

const historyTab = document.getElementById('history-tab');
const assistantTab = document.getElementById('assistant-tab');
historyTab.addEventListener("click",function(){
  historyTab.classList.add('text-white','bg-gradient-to-r','from-blue-500','to-purple-600');
historyTab.classList.remove('text-gray-600');
  assistantTab.classList.remove('text-white','bg-gradient-to-r','from-blue-500','to-purple-600');
assistantTab.classList.add('text-gray-600');
 document.getElementById('expense-form').classList.add("hidden");

})