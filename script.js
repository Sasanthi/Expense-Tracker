console.log("script loaded!");
const expenseForm = 
document.getElementById("expense-form");

const expenseList = 
document.getElementById("expense-list");

const totalExpensesDisplay = 
document.getElementById("total-expenses");

let totalExpenses = 0;

const transactionCountDisplay = 
document.getElementById("transaction-count");
let transactionCount = 0;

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

transactionCount++;

transactionCountDisplay.textContent = 
transactionCount;

if(expenseList.querySelector("td[colspan='5']"))
{expenseList.innerHTML = "";}

const newRow = 
document.createElement("tr");

newRow.innerHTML = `
    <td>${description}</td>
    <td>${category}</td>
    <td>${date}</td>
    <td>Rs. ${Number(amount).toFixed(2)}</td>
    <td><button type="button"
    class="delete-btn">Delete</button></td>
`;

expenseList.appendChild(newRow);

newRow.querySelector(".delete-btn").addEventListener("click",function(){
    totalExpenses -= Number(amount);
    totalExpensesDisplay.textContent = "Rs. " +
    totalExpenses.toFixed(2);
    transactionCount--;
    transactionCountDisplay.textContent = 
    transactionCount;
    newRow.remove();
     
});


expenseForm.reset();
    });