const token =
    localStorage.getItem("access");

if (!token) {

    window.location.href =
        "/login/";
}

async function addExpense() {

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

    if (receipt) {

        formData.append(
            "receipt",
            receipt
        );
    }

    const response =
        await fetch(
            "/api/expenses/",
            {
                method: "POST",

                headers: {
                    "Authorization":
                        `Bearer ${token}`
                },

                body: formData
            }
        );

    if (response.ok) {

        alert("Expense Added");

        window.location.href =
            "/expenses/";
    }
    else {

        const error =
            await response.json();

        console.log(error);

        alert("Error adding expense");
    }
}