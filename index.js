// index.js
const weatherApi = "https://api.weather.gov/alerts/active?area="

// Grab DOM elements
const stateInput = document.getElementById("state-input");
const fetchAlertsBtn = document.getElementById("fetch-alerts");
const alertsDisplay = document.getElementById("alerts-display");
const errorMessage = document.getElementById("error-message");

// Helper to show errors
function showError(message) {
  errorMessage.textContent = message;
  errorMessage.classList.remove("hidden");
}

// Helper to clear and hide errors
function clearError() {
  errorMessage.textContent = "";
  errorMessage.classList.add("hidden");
}

// Step 2 & 3: Display alerts and reset previous UI
function displayAlerts(data) {
  clearError();
  alertsDisplay.innerHTML = "";

  const summary = document.createElement("h2");
  summary.textContent = `${data.title}: ${data.features.length}`;
  alertsDisplay.appendChild(summary);

  const ul = document.createElement("ul");
  data.features.forEach((alert) => {
    const li = document.createElement("li");
    li.textContent = alert.properties.headline;
    ul.appendChild(li);
  });

  alertsDisplay.appendChild(ul);
}

// Step 1 & 4: Fetch alerts and handle errors
async function fetchWeatherAlerts(state) {
  try {
    if (!state || !state.trim()) {
      throw new Error("Please enter a valid state abbreviation.");
    }

    const response = await fetch(`${weatherApi}${state.trim().toUpperCase()}`);

    if (!response.ok) {
      throw new Error(`Failed to fetch weather alerts (Status: ${response.status})`);
    }

    const data = await response.json();
    displayAlerts(data);
  } catch (errorObject) {
    alertsDisplay.innerHTML = "";
    showError(errorObject.message);
  }
}

// Button click listener
fetchAlertsBtn.addEventListener("click", () => {
  const state = stateInput.value;
  stateInput.value = "";
  fetchWeatherAlerts(state);
});