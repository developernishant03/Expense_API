console.log("login.js loaded");

async function login() {

    console.log("Login function called");

    const username =
        document.getElementById("username").value;

    const password =
        document.getElementById("password").value;

    try {

        const response = await fetch(
            "/api/token/",
            {
                method: "POST",

                headers: {
                    "Content-Type": "application/json"
                },

                body: JSON.stringify({
                    username,
                    password
                })
            }
        );

        const data = await response.json();

        console.log(data);

        if (data.access) {

            localStorage.setItem(
                "access",
                data.access
            );

            alert("Login Successful");

            window.location.href = "/dashboard/";
        }
        else {

            alert("Invalid Credentials");
        }

    } catch(error) {

        console.log(error);

        alert("Something went wrong");
    }
}

window.login = login;