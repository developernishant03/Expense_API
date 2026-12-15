const token = localStorage.getItem('access');

if (!token) {
    window.location.href = '/login/';
}

async function loadSummary() {

    const response = await fetch(
        '/api/summary/',
        {
            headers: {
                Authorization: `Bearer ${token}`
            }
        }
    );

    const data = await response.json();

    document.getElementById(
        'total_expense'
    ).innerText =
        `₹ ${data.total_expense}`;
}

function logout() {

    localStorage.removeItem('access');

    window.location.href = '/login/';
}

loadSummary();

async function loadCategorySummary() {

    const response =
        await fetch(
            "/api/category-summary/",
            {
                headers: {
                    Authorization:
                        `Bearer ${token}`
                }
            }
        );

    const data =
        await response.json();

    console.log("Category Data:", data);
    let html = "";

    data.forEach(item => {

        html += `
            <p>
                <strong>
                    ${item.category}
                </strong>

                : ₹${item.total}
            </p>
        `;
    });

    document.getElementById(
        "categorySummary"
    ).innerHTML = html;
}


async function loadMonthlySummary() {

    const response =
        await fetch(
            "/api/monthly-summary/",
            {
                headers: {
                    Authorization:
                        `Bearer ${token}`
                }
            }
        );

    const data =
        await response.json();
    
        console.log("Monthly Data:", data);
    let html = "";

    data.forEach(item => {

        html += `
            <p>

                Month ${item.month}

                : ₹${item.total}

            </p>
        `;
    });

    document.getElementById(
        "monthlySummary"
    ).innerHTML = html;
}
loadSummary();
loadCategorySummary();
loadMonthlySummary();