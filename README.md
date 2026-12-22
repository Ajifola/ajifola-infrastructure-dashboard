# Ajifola Infrastructure Dashboard

A web-based infrastructure monitoring dashboard built to monitor API availability, database connectivity, application information, and API response performance.

## Project Overview

The Ajifola Infrastructure Dashboard provides a simple interface for monitoring a backend API and its database health.

It connects to the Ajifola Flask API running locally and displays real-time status information, response-time measurements, and recent monitoring history.

## Features

- **API Monitoring:** Checks whether the backend API is online or offline.
- **Database Health Monitoring:** Checks database connectivity through the API health endpoint.
- **Application Information:** Displays the API version, welcome message, and description.
- **Response-Time Monitoring:** Measures API response time in milliseconds.
- **Monitoring History:** Keeps the five most recent successful response-time measurements during the current browser session.
- **Performance Chart:** Displays recent response-time measurements visually.
- **Average Response Time:** Calculates the average of the five most recent successful measurements.
- **Automatic Monitoring:** Refreshes monitoring information every 30 seconds.
- **Manual Refresh:** Allows users to refresh the dashboard manually.
- **Responsive Design:** Supports mobile, tablet, and desktop layouts.
- **Error Handling:** Displays API and database connection states when errors occur.

## Technologies Used

- HTML5
- CSS3
- JavaScript
- Fetch API
- Python Flask API
- PostgreSQL

## Project Structure

```text
ajifola-infrastructure-dashboard/
│
├── index.html
├── style.css
├── script.js
├── README.md
│
└── images/
```

## Backend Connection

The dashboard communicates with the Flask API using:

```text
http://localhost:3003
```

The database health check uses:

```text
http://localhost:3003/health
```

The health endpoint reports whether the backend application can connect to its PostgreSQL database.

## How to Run Locally

### 1. Start the Backend API

Start your existing Ajifola Flask API and ensure it is available on port `3003`.

### 2. Open the Dashboard Project

Open the `ajifola-infrastructure-dashboard` folder in Visual Studio Code.

### 3. Start a Local Development Server

Open the VS Code terminal inside the dashboard folder and run:

```powershell
py -m http.server 5500
```

### 4. Open the Dashboard

Visit:

```text
http://localhost:5500
```

The dashboard should connect to the Flask API running on port `3003`.

## Monitoring Configuration

The dashboard uses the following monitoring interval:

```javascript
const REFRESH_INTERVAL = 30000;
```

This represents 30 seconds.

Response-time indicators use these thresholds:

| Response Time | Status |
|---|---|
| Below 100 ms | Fast |
| 100–500 ms | Moderate |
| Above 500 ms | Slow |

The dashboard retains the five most recent successful response-time measurements in browser memory. These measurements reset when the page is reloaded.

## Important Notes

- The Flask API must be running for the dashboard to retrieve backend information.
- PostgreSQL must be available for the database health check to report a connected status.
- The dashboard currently uses a local API address and is intended for local development.
- This project is a monitoring interface, not a production infrastructure monitoring platform.

## Project Goals

This project demonstrates practical frontend development, API integration, asynchronous JavaScript, backend health monitoring, responsive web design, and basic infrastructure observability.

## Author

**Ajifola**

GitHub: https://github.com/Ajifola

---

*Built as part of the Ajifola software development learning journey.*
