console.log("script loaded!");

const expenseForm = document.getElementById("expense-form");
const expenseList = document.getElementById("expense-list");

const totalExpensesDisplay = document.getElementById("total-expenses");
const transactionCountDisplay = document.getElementById("transaction-count");

// Load saved expenses from Local Storage
let expenses = JSON.parse(localStorage.getItem("expenses")) || [];

// Save expenses to Local Storage
function saveExpenses() {
    localStorage.setItem("expenses", JSON.stringify(expenses));
}

// Display expenses and update dashboard
function displayExpenses() {

    expenseList.innerHTML = "";

    if (expenses.length === 0) {
        expenseList.innerHTML = `
            <tr>
                <td colspan="5">No expenses added yet.</td>
            </tr>
        `;
    }

    expenses.forEach(function(expense, index) {

        const newRow = document.createElement("tr");

        newRow.innerHTML = `
            <td>${expense.description}</td>
            <td>${expense.category}</td>
            <td>${expense.date}</td>
            <td>Rs. ${Number(expense.amount).toFixed(2)}</td>
            <td><button type="button" class="delete-btn">Delete</button></td>
        `;

        newRow.querySelector(".delete-btn").addEventListener("click", function() {

            expenses.splice(index, 1);

            saveExpenses();
            displayExpenses();

        });

        expenseList.appendChild(newRow);

    });

    // Calculate total expenses
    const totalExpenses = expenses.reduce(function(total, expense) {
        return total + Number(expense.amount);
    }, 0);

    totalExpensesDisplay.textContent =
        "Rs. " + totalExpenses.toFixed(2);

    // Update transaction count
    transactionCountDisplay.textContent = expenses.length;

}

// Add a new expense
expenseForm.addEventListener("submit", function(event) {

    event.preventDefault();

    const description = document.getElementById("description").value;
    const amount = document.getElementById("amount").value;
    const category = document.getElementById("category").value;
    const date = document.getElementById("date").value;

    const newExpense = {
        description: description,
        amount: Number(amount),
        category: category,
        date: date
    };

    expenses.push(newExpense);

    saveExpenses();
    displayExpenses();

    expenseForm.reset();

});

// Display saved expenses when the page opens
displayExpenses();