
// Load monthly budget from browser storage
let monthlyBudget = Number(
    localStorage.getItem("monthlyBudget")
) || 15000;

// Store all expenses here
let expenses = JSON.parse(
    localStorage.getItem("expenses")
) || [];

// Find the HTML elements
const expenseForm = document.getElementById("expense-form");
const budgetDisplay = document.getElementById("budget");
const changeBudgetButton = document.getElementById("change-budget");

const expenseName = document.getElementById("expense-name");
const expenseAmount = document.getElementById("expense-amount");
const expenseCategory = document.getElementById("expense-category");

const totalExpensesDisplay = document.getElementById("total-expenses");
const remainingBalanceDisplay = document.getElementById("remaining-balance");
const transactionList = document.getElementById("transaction-list");


// Change monthly budget
changeBudgetButton.addEventListener("click", function() {

    const newBudgetInput = prompt(
        "Enter your new monthly budget:",
        monthlyBudget
    );

    if (newBudgetInput === null) return;

    const newBudget = Number(newBudgetInput);

    if (
        newBudgetInput.trim() === "" ||
        !Number.isFinite(newBudget) ||
        newBudget <= 0
    ) {
        alert("Please enter a valid budget.");
        return;
    }

    monthlyBudget = newBudget;

    localStorage.setItem(
        "monthlyBudget",
        monthlyBudget
    );

    updateDashboard();

});


// When someone submits the expense form
expenseForm.addEventListener("submit", function(event) {

    event.preventDefault();

    const name = expenseName.value.trim();
    const amount = Number(expenseAmount.value);
    const category = expenseCategory.value;

    if (!name || !Number.isFinite(amount) || amount <= 0) {
        alert("Please enter a valid expense.");
        return;
    }

    const expense = {
        name: name,
        amount: amount,
        category: category
    };

    expenses.push(expense);

    updateDashboard();

    expenseForm.reset();

});


// Update the dashboard
function updateDashboard() {

    const total = expenses.reduce(function(sum, expense) {
        return sum + expense.amount;
    }, 0);

    const remaining = monthlyBudget - total;

    localStorage.setItem(
        "expenses",
        JSON.stringify(expenses)
    );

    budgetDisplay.textContent = "৳" + monthlyBudget.toFixed(2);
    totalExpensesDisplay.textContent = "৳" + total.toFixed(2);
    remainingBalanceDisplay.textContent = "৳" + remaining.toFixed(2);

    transactionList.innerHTML = "";

    if (expenses.length === 0) {
        transactionList.textContent = "No expenses added yet.";
        return;
    }

    expenses.forEach(function(expense, index) {

        const item = document.createElement("div");
        item.className = "transaction";

        const description = document.createElement("span");
        description.textContent = expense.name + " (" + expense.category + ")";

        const price = document.createElement("span");
        price.textContent = "৳" + expense.amount.toFixed(2);

        const deleteButton = document.createElement("button");
        deleteButton.textContent = "Delete";

        deleteButton.addEventListener("click", function() {

            expenses.splice(index, 1);

            updateDashboard();

        });

        item.appendChild(description);
        item.appendChild(price);
        item.appendChild(deleteButton);

        transactionList.appendChild(item);

    });

}


// Load previously saved expenses
updateDashboard();
