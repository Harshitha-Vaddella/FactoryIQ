
# FactoryIQ – Manufacturing Excellence Portal

A full-stack manufacturing management application designed to manage projects, production, quality inspections, inventory, suppliers, and purchase orders through a centralized dashboard.

## Project Overview

FactoryIQ helps organize manufacturing operations and monitor business performance using a React frontend, Django REST Framework backend, and MySQL database.

## Features

- **Dashboard:** View key manufacturing metrics and operational summaries.
- **Project Management:** Create, view, update, delete, filter, and sort projects.
- **Production Management:** Manage production orders and monitor production quantities and statuses.
- **Quality Management:** Record inspections and track passed and rejected quantities.
- **Inventory Management:** Track inventory levels and reorder thresholds.
- **Supply Chain Management:** View supplier information and manage purchase orders.
- **Reports & Analytics:** Visualize operational data using charts and KPI cards.
- **CSV Export:** Export manufacturing report data as a CSV file.

## Technology Stack

### Frontend
- React
- JavaScript
- Vite
- HTML5
- CSS3
- Recharts

### Backend
- Python
- Django
- Django REST Framework
- django-cors-headers

### Database
- MySQL

### Development Tools
- Visual Studio Code
- Git
- GitHub
- MySQL Workbench

## Project Structure

```text
FactoryIQ/
├── backend/
│   ├── config/
│   ├── operations/
│   ├── manage.py
│   └── requirements.txt
├── frontend/
│   ├── public/
│   ├── src/
│   ├── package.json
│   └── vite.config.js
├── .gitignore
└── README.md
```

## Installation and Setup

### Prerequisites

Install the following before running the project:

- Python
- Node.js and npm
- MySQL Server
- Git

### 1. Clone the Repository

```bash
git clone https://github.com/Harshitha-Vaddella/FactoryIQ.git
cd FactoryIQ
```

### 2. Backend Setup

Open a terminal:

```bash
cd backend
```

Create and activate a virtual environment:

```powershell
python -m venv venv
.\venv\Scripts\Activate.ps1
```

Install dependencies:

```bash
pip install -r requirements.txt
```

### 3. Configure Environment Variables

Create a `.env` file inside the `backend` directory.

Add your own local configuration:

```env
DJANGO_SECRET_KEY=your_django_secret_key
DB_NAME=factoryiq_db
DB_USER=your_mysql_username
DB_PASSWORD=your_mysql_password
DB_HOST=localhost
DB_PORT=3306
```

Create the MySQL database named `factoryiq_db` before running migrations.

**Important:** Never commit your `.env` file or expose database credentials.

### 4. Run Database Migrations

```bash
python manage.py migrate
```

### 5. Start the Django Backend

```bash
python manage.py runserver
```

Backend URL:

`http://127.0.0.1:8000/`

API base URL:

`http://127.0.0.1:8000/api/`

### 6. Frontend Setup

Open another terminal:

```bash
cd frontend
```

Install dependencies:

```bash
npm install
```

Start the development server:

```bash
npm run dev
```

Frontend URL:

`http://localhost:5173/`

## API Endpoints

| Module | Endpoint |
|---|---|
| Projects | `/api/projects/` |
| Production Orders | `/api/production-orders/` |
| Quality Inspections | `/api/quality-inspections/` |
| Inventory Items | `/api/inventory-items/` |
| Suppliers | `/api/suppliers/` |
| Purchase Orders | `/api/purchase-orders/` |

## Reports and Analytics

The application includes dashboard metrics and visual reports for:

- Project status
- Production status
- Quality inspection results
- Purchase order status

Reports can also be exported in CSV format.


## Application Screenshots

### 1. Overview Dashboard
![FactoryIQ Dashboard](screenshots/dashboard.png)

### 2. Projects Management
![Projects Management](screenshots/projects.png)

### 3. Production Management
![Production Management](screenshots/production.png)

### 4. Quality Inspection
![Quality Inspection](screenshots/quality.png)

### 5. Inventory Management
![Inventory Management](screenshots/inventory.png)

### 6. Supply Chain Management
![Supply Chain Management](screenshots/supply-chain.png)

### 7. Reports & Analytics
![Reports and Analytics](screenshots/reports.png)


## Future Enhancements

- User authentication and role-based access control
- Advanced analytics and reporting
- Supplier management enhancements
- Production planning improvements
- Cloud deployment

## Author

**Harshitha Vaddella**

GitHub: [Harshitha-Vaddella](https://github.com/Harshitha-Vaddella)

LinkedIn: [Vaddella Sai Harshitha](https://www.linkedin.com/in/vaddella-sai-harshitha/)

---

*FactoryIQ – Manufacturing Excellence Portal*
