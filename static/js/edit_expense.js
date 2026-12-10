const token =
    localStorage.getItem("access");

const expenseId =
    document.getElementById(
        "expense_id"
    ).value;

async function loadExpense() {

    const response =
        await fetch(
            `/api/expenses/${expenseId}/`,
            {
                headers: {
                    Authorization:
                        `Bearer ${token}`
                }
            }
        );

    const expense =
        await response.json();

    document.getElementById("title").value =
        expense.title;

    document.getElementById("amount").value =
        expense.amount;

    document.getElementById("category").value =
        expense.category;

    document.getElementById("description").value =
        expense.description;

    document.getElementById("expense_date").value =
        expense.expense_date;
}

async function updateExpense() {

    const response =
        await fetch(
            `/api/expenses/${expenseId}/`,
            {
                method: "PUT",

                headers: {
                    "Content-Type":
                        "application/json",

                    Authorization:
                        `Bearer ${token}`
                },

                body: JSON.stringify({
                    title:
                        document.getElementById("title").value,

                    amount:
                        document.getElementById("amount").value,

                    category:
                        document.getElementById("category").value,

                    description:
                        document.getElementById("description").value,

                    expense_date:
                        document.getElementById("expense_date").value,
                })
            }
        );

    if (response.ok) {

        alert(
            "Expense Updated"
        );

        window.location.href =
            "/expenses/";
    }
}

loadExpense();