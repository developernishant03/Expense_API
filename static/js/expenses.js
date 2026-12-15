const token =
    localStorage.getItem("access");

if (!token) {

    window.location.href = "/login/";
}

async function loadExpenses(search = "", ordering = "", category = "") {

    const response =
        await fetch(
            `/api/expenses/?search=${search}&ordering=${ordering}&category=${category}`,
            {
                headers: {
                    Authorization:
                        `Bearer ${token}`
                }
            }
        );

    const data =
        await response.json();

    let rows = "";

    data.results.forEach(expense => {

        rows += `
            <tr>
                <td>${expense.title}</td>
                <td>${expense.amount}</td>
                <td>${expense.category}</td>
                <td>${expense.expense_date}</td>
                <td>

${expense.receipt ?

`<a
    href="${expense.receipt}"
    target="_blank"
>
    View Receipt
</a>`

:

'No Receipt'}

</td>
                <td>
    <div class="d-flex gap-2">
        <a
            href="/edit-expense/${expense.id}/"
            class="btn btn-warning btn-sm"
        >
            Edit
        </a>

        <button
            class="btn btn-danger btn-sm"
            onclick="deleteExpense(${expense.id})"
        >
            Delete
        </button>
    </div>
</td>
            </tr>
        `;
    });

    document.getElementById(
        "expenseTable"
    ).innerHTML = rows;
}

loadExpenses();

// expense delete function
async function deleteExpense(id) {

    const confirmDelete =
        confirm(
            "Are you sure?"
        );

    if (!confirmDelete) {
        return;
    }

    const response =
        await fetch(
            `/api/expenses/${id}/`,
            {
                method: "DELETE",

                headers: {
                    Authorization:
                        `Bearer ${token}`
                }
            }
        );

    if (response.ok) {

        alert(
            "Expense Deleted"
        );

        loadExpenses();
    }
}
// searching function
document
    .getElementById("searchInput")
    .addEventListener(
        "keyup",
        function () {

            const ordering =
                document.getElementById(
                    'ordering'
                ).value;

            const category =
                document.getElementById(
                    'categoryFilter'
                ).value;

            loadExpenses(
                this.value,
                ordering,
                category
            );

        }
    );

// ordering function    
document
    .getElementById('ordering')
    .addEventListener(
        'change',
        function () {

            const search =
                document.getElementById(
                    'searchInput'
                ).value;

            const category =
                document.getElementById(
                    'categoryFilter'
                ).value;

            loadExpenses(
                search,
                this.value,
                category
            );
        }
    );

// category function    
document
    .getElementById('categoryFilter')
    .addEventListener(
        'change',
        function () {

            const search =
                document.getElementById(
                    'searchInput'
                ).value;

            const ordering =
                document.getElementById(
                    'ordering'
                ).value;

            loadExpenses(
                search,
                ordering,
                this.value
            );
        }
    );    