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

    const formData = new FormData();

    formData.append(
        "title",
        document.getElementById("title").value
    );

    formData.append(
        "amount",
        document.getElementById("amount").value
    );

    formData.append(
        "category",
        document.getElementById("category").value
    );

    formData.append(
        "description",
        document.getElementById("description").value
    );

    formData.append(
        "expense_date",
        document.getElementById("expense_date").value
    );

    const receipt =
        document.getElementById("receipt").files[0];


    formData.append(
        "receipt",
        receipt
    );

    const response =
        await fetch(
            `/api/expenses/${expenseId}/`,
            {
                method: "PATCH",

                headers: {
                    "Authorization":
                        `Bearer ${token}`
                },

                body: formData
            }
        );

    const data =
        await response.json();


    if (response.ok) {

        alert("Expense Updated");

        window.location.href =
            "/expenses/";
    }
}


loadExpense();