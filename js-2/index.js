const calculateButton=document.getElementById("calculate");
// console.log(calculateButton);
calculateButton.addEventListener("click",function(){
    const income = parseFloat(document.getElementById("income").value);
    // console.log(income);
    // console.log(income);
    const software =parseFloat( document.getElementById("software").value);
    // console.log(software);
    const courses = parseFloat(document.getElementById("courses").value);
    // console.log(courses);
    const internet = parseFloat(document.getElementById("internet").value);
    // console.log(internet);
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