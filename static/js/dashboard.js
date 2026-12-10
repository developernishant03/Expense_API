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