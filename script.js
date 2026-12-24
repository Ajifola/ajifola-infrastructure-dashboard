
// ==========================
// AJIFOLA INFRASTRUCTURE DASHBOARD
// AUTOMATIC MONITORING
// ==========================

const API_URL = "https://luqmon-api.onrender.com";
const REFRESH_INTERVAL = 30000;

const apiStatus = document.getElementById("api-status");
const databaseStatus = document.getElementById("database-status");
const appVersion = document.getElementById("app-version");

const apiMessage = document.getElementById("api-message");
const apiDescription = document.getElementById("api-description");

const responseTime = document.getElementById("response-time");
const responseHistory = document.getElementById("response-history");
const responseChart = document.getElementById("response-chart");
const averageResponseTime = document.getElementById("average-response-time");

const refreshButton = document.getElementById("refresh-button");
const lastChecked = document.getElementById("last-checked");

const responseTimes = [];

let isLoading = false;


// LOAD DASHBOARD INFORMATION

async function loadDashboard() {

    if (isLoading) return;

    isLoading = true;
    refreshButton.disabled = true;

    apiStatus.textContent = "Checking...";
    apiStatus.className = "status-unknown";

    databaseStatus.textContent = "Checking...";
    databaseStatus.className = "status-unknown";

    try {

        // FETCH API INFORMATION

        const startTime = performance.now();

        const response = await fetch(API_URL);

        if (!response.ok) {
            throw new Error(
                `API request failed: ${response.status} ${response.statusText}`
            );
        }

        const data = await response.json();

        const duration = Math.round(
            performance.now() - startTime
        );

        // DISPLAY RESPONSE TIME

        responseTime.textContent = `${duration} ms`;

        if (duration < 100) {
            responseTime.className = "response-fast";
        } else if (duration <= 500) {
            responseTime.className = "response-moderate";
        } else {
            responseTime.className = "response-slow";
        }


        // RECORD API RESPONSE TIME

        const historyItem = document.createElement("li");

        historyItem.textContent =
            `${new Date().toLocaleTimeString()} — ${duration} ms`;

        if (
            responseHistory.children.length === 1 &&
            responseHistory.textContent.includes(
                "Waiting for monitoring data"
            )
        ) {
            responseHistory.replaceChildren();
        }

        responseHistory.prepend(historyItem);

        // KEEP ONLY FIVE RECENT RECORDS

        while (responseHistory.children.length > 5) {
            responseHistory.lastElementChild.remove();
        }


        // UPDATE PERFORMANCE CHART

        responseTimes.push(duration);

        if (responseTimes.length > 5) {
            responseTimes.shift();
        }

        // CALCULATE AVERAGE RESPONSE TIME

        const totalResponseTime = responseTimes.reduce(
            (total, time) => total + time,
            0
        );

        const average = Math.round(
            totalResponseTime / responseTimes.length
        );

        averageResponseTime.textContent = `${average} ms`;


        // DRAW PERFORMANCE CHART

        responseChart.replaceChildren();

        const maxTime = Math.max(...responseTimes, 1);

        responseTimes.forEach((time, index) => {

            const barItem = document.createElement("div");
            barItem.className = "chart-bar-item";

            const value = document.createElement("span");
            value.textContent = `${time} ms`;

            const bar = document.createElement("div");
            bar.className = "chart-bar";

            bar.style.height =
                `${Math.max((time / maxTime) * 100, 8)}%`;

            const label = document.createElement("span");
            label.textContent = `Check ${index + 1}`;

            barItem.append(value, bar, label);

            responseChart.appendChild(barItem);

        });


        // UPDATE API INFORMATION

        apiStatus.textContent = "Online";
        apiStatus.className = "status-online";

        appVersion.textContent = data.version ?? "Unavailable";
        apiMessage.textContent = data.message ?? "No message available.";
        apiDescription.textContent =
            data.description ?? "No description available.";


        // FETCH DATABASE HEALTH

        try {

            const healthResponse = await fetch(`${API_URL}/health`);

            const healthData = await healthResponse.json();
            if (
                healthResponse.ok &&
                healthData.status === "healthy" &&
                healthData.database === "connected"
            ) {
                databaseStatus.textContent = "Connected";
                databaseStatus.className = "status-online";

            } else if (healthData.database === "disconnected") {

                databaseStatus.textContent = "Disconnected";
                databaseStatus.className = "status-offline";

            } else {

                databaseStatus.textContent = "Unknown";
                databaseStatus.className = "status-unknown";

            }

        } catch (error) {

            databaseStatus.textContent = "Unknown";
            databaseStatus.className = "status-unknown";

            console.error("Database health check error:", error);

        }

    } catch (error) {

        // API ERROR HANDLING

        apiStatus.textContent = "Offline";
        apiStatus.className = "status-offline";

        databaseStatus.textContent = "Unknown";
        databaseStatus.className = "status-unknown";

        appVersion.textContent = "Unavailable";
        apiMessage.textContent =
            "Could not retrieve API information.";

        apiDescription.textContent = error.message;

        responseTime.textContent = "Unavailable";
        responseTime.className = "response-slow";

        console.error("Dashboard API error:", error);

    } finally {

        // CLEANUP

        lastChecked.textContent =
            `Last checked: ${new Date().toLocaleString()}`;

        isLoading = false;
        refreshButton.disabled = false;

        console.log("Dashboard monitoring completed.");

    }
}


// MANUAL REFRESH

refreshButton.addEventListener("click", loadDashboard);


// INITIAL DASHBOARD LOAD

loadDashboard();


// AUTOMATIC REFRESH EVERY 30 SECONDS

setInterval(loadDashboard, REFRESH_INTERVAL);
