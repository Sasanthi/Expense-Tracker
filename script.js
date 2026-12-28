console.log("script loaded!");
const expenseForm = 
document.getElementById("expense-form");

const expenseList = 
document.getElementById("expense-list");
const totalExpensesDisplay = 
document.getElementById("total-expenses");

let totalExpenses = 0;

expenseForm.addEventListener("submit",
    function(event){
event.preventDefault();

const description = 
document.getElementById("description").value;
const amount =
document.getElementById("amount").value;

const category =
document.getElementById("category").value;

const date = 
document.getElementById("date").value;

totalExpenses += Number(amount);

totalExpensesDisplay.textContent = 
"Rs. " + totalExpenses.toFixed(2);

if(expenseList.querySelector("td[colspan='4']"))
{expenseList.innerHTML = "";}

const newRow = 
document.createElement("tr");

newRow.innerHTML = `
    <td>${description}</td>
    <td>${category}</td>
    <td>${date}</td>
    <td>Rs. ${Number(amount).toFixed(2)}</td>
`;

expenseList.appendChild(newRow);


expenseForm.reset();
    });