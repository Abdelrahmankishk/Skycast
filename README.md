# Skycast — JavaScript & AJAX

A **JavaScript-based Weather Forecast Application** that integrates with WeatherAPI using AJAX and the Fetch API. The project focuses on practicing asynchronous JavaScript, API integration, Promises, `async/await`, DOM manipulation, and dynamic data rendering through an interactive weather application.

## 🌐 Live Demo

[**View the Deployed Application**](https://abdelrahmankishk.github.io/Skycast/)

---

## 📌 Project Overview

Skycast is an interactive weather application that retrieves real-time weather conditions and forecast information for different cities using the WeatherAPI service.

Users can search for cities, view their current weather conditions, and explore a three-day weather forecast. The application also provides city suggestions based on the user's search input.

The application communicates with WeatherAPI through asynchronous HTTP requests using the JavaScript Fetch API. It processes JSON responses and dynamically updates the interface without requiring page reloads.

JavaScript handles API communication, asynchronous operations, search suggestions, weather condition mapping, error handling, and dynamic DOM manipulation, while HTML, CSS, and Tailwind CSS provide the application structure and presentation.

## ✨ Key Features

- **Current Weather:** Retrieve and display current weather conditions, temperature, and additional weather statistics.
- **Three-Day Forecast:** Retrieve and display daily weather conditions, minimum and maximum temperatures, and rain probability.
- **City Search:** Search for weather information using city names.
- **Search Suggestions:** Retrieve matching cities dynamically through the WeatherAPI search endpoint.
- **Dynamic Weather Display:** Generate weather information and forecast cards using data retrieved from API responses.
- **AJAX Integration:** Communicate with external API endpoints using asynchronous HTTP requests through the Fetch API.
- **Dynamic Weather Themes:** Change the application's background and visual effects based on weather condition codes.
- **Error Handling:** Handle failed requests and display appropriate error messages.
- **Search Optimization:** Apply debouncing to search suggestions and use `AbortController` to cancel previous requests when new searches are initiated.

## 🛠️ Technologies & Tools

| **Technology** | **Purpose** |
|---|---|
| JavaScript (ES6+) | Application logic, asynchronous operations, event handling, and DOM manipulation |
| Fetch API | Sending asynchronous HTTP requests and retrieving weather data |
| AJAX | Communicating with external API endpoints and updating application content without page reloads |
| AbortController | Cancelling outdated search suggestion requests |
| HTML5 | Structuring the weather interface and its dynamic content |
| CSS3 | Custom styling, animations, transitions, and responsive layouts |
| Tailwind CSS 4 | Responsive layouts and utility-based styling |
| Font Awesome | Interface icons |
| GitHub Pages | Hosting and deploying the application |

## 💡 Technical Highlights

This project demonstrates practical use of asynchronous JavaScript and browser APIs:

- Using the Fetch API to send HTTP GET requests to external API endpoints.
- Implementing asynchronous functions with `async/await` to handle network requests.
- Processing Fetch API responses using `response.json()`.
- Working with JavaScript Promises and `try/catch` for asynchronous error handling.
- Retrieving current weather conditions and forecast information through API requests.
- Fetching city suggestions dynamically based on user search input.
- Using `setTimeout()` and `clearTimeout()` to implement debounced search requests.
- Using `AbortController` to cancel previous search requests when a new query is entered.
- Extracting and handling nested JSON response objects and arrays.
- Dynamically generating weather cards using template literals and DOM manipulation.
- Using array methods and object iteration to map weather condition codes to corresponding visual themes.
- Formatting dates and local times using JavaScript's `Date` and `Intl.DateTimeFormat` APIs.
- Separating API communication, data processing, weather rendering, and search functionality into reusable JavaScript functions.
- Handling failed API requests and updating the interface with appropriate error messages.
- Using event listeners to handle search input, city selection, and clearing the search field.

## 🔌 API Integration

The application uses **WeatherAPI** to retrieve weather information and city suggestions.

**API Website:** [WeatherAPI.com](https://www.weatherapi.com/)

The application primarily uses two endpoints:

**1. Current Weather & Forecast**

GET /v1/forecast.json?key=API_KEY&q=Alexandria&days=3

Retrieves current weather conditions and a three-day forecast for the specified location.

**2. City Search**

GET /v1/search.json?key=API_KEY&q=London

Retrieves matching locations based on the provided search query, allowing the application to display dynamic city suggestions.

The retrieved JSON data is processed by JavaScript and used to dynamically update the application interface without refreshing the page.

---

**Status:** Completed and deployed using GitHub Pages.
