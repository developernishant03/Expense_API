const token =
    localStorage.getItem("access");

if (!token) {

    window.location.href =
        "/login/";
}

async function addExpense() {

    const title =
        document.getElementById("title").value;

    const amount =
        document.getElementById("amount").value;

    const category =
        document.getElementById("category").value;

    const description =
        document.getElementById("description").value;

    const expense_date =
        document.getElementById("expense_date").value;

    const response =
        await fetch(
            "/api/expenses/",
            {
                method: "POST",

                headers: {
    "Content-Type": "application/json",
    "Authorization": `Bearer ${token}`
},

                body: JSON.stringify({
                    title,
                    amount,
                    category,
                    description,
                    expense_date
                })
            }
        );

    if (response.ok) {

        alert("Expense Added");

        window.location.href =
            "/expenses/";
    }
}
