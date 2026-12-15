# Expense Tracker API

A web-based Expense Tracker application built with Django and Django
REST Framework. The application allows users to manage expenses through
a dashboard and REST API.

## Features

-   User authentication using JWT (access and refresh tokens)
-   Create, view, update, and delete expenses
-   Organize expenses by category
-   Store expense details such as title, amount, description, and
    expense date
-   Dashboard interface for managing expenses
-   REST API endpoints for expense operations
-   PostgreSQL database integration

> Note: Update this list if any feature is not implemented in your
> deployed version.

## Screenshots

Add screenshots of your application here. You can upload images to your
GitHub repository (for example, inside a `screenshots/` folder) and
embed them like this:

``` markdown
![Expense Dashboard](screenshots/dashboard.png)
```

Suggested screenshots: - Dashboard - Login page - Expense list -
Add/Edit Expense form

## Tech Stack

-   **Backend:** Python, Django
-   **API:** Django REST Framework
-   **Authentication:** Simple JWT
-   **Database:** PostgreSQL
-   **Frontend:** HTML, CSS, JavaScript, jQuery (if used in your
    project)
-   **Deployment:** Render

## Live URL

**Dashboard:** https://expense-api-kj8d.onrender.com/dashboard/

## Installation Steps

Follow these steps to run the project locally.

### 1. Clone the repository

``` bash
git clone <YOUR_GITHUB_REPOSITORY_URL>
cd <YOUR_PROJECT_FOLDER>
```

Replace the placeholders with your GitHub repository URL and project
folder name.

### 2. Create and activate a virtual environment

On Windows PowerShell:

``` powershell
python -m venv venv
venv\Scripts\Activate.ps1
```

On Windows Command Prompt:

``` bat
python -m venv venv
venv\Scripts\activate
```

### 3. Install dependencies

``` bash
pip install -r requirements.txt
```

If your repository does not yet contain `requirements.txt`, create it
from your working environment:

``` bash
pip freeze > requirements.txt
```

### 4. Configure environment variables and database

Configure your Django settings with the required values for your local
environment, including:

-   Django secret key
-   Debug setting
-   PostgreSQL database name
-   PostgreSQL username and password
-   Database host and port

Do not commit secret keys or database passwords to GitHub. If the
project uses a `.env` file, create it locally using the
environment-variable names expected by your settings.

### 5. Apply database migrations

``` bash
python manage.py makemigrations
python manage.py migrate
```

### 6. Create a superuser (optional)

``` bash
python manage.py createsuperuser
```

### 7. Run the development server

``` bash
python manage.py runserver
```

Open the application in your browser:

``` text
http://127.0.0.1:8000/dashboard/
```

## API

The API routes are configured in the Django URL configuration. For
example, the expenses endpoint may be available at:

``` text
/api/expenses/
```

Check the project's URL configuration for the exact endpoint paths and
supported methods.

## License

Add a license to this project if you intend to distribute or reuse it.
