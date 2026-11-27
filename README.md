# Weather App

A lightweight real-time weather app built from scratch to test and practice core React fundamentals—including hooks, controlled forms, conditional rendering, and chained asynchronous API calls.

<!-- Uncomment and replace once you add a screenshot
![Weather App Screenshot](./screenshot.png)
-->

## Features

- **Live Default Weather:** Automatically fetches and displays current weather for Hyderabad on initial page load using `useEffect`.
- **City Search:** Search any city worldwide with a controlled form input and instant UI updates.
- **Real-Time Metrics:** Displays current temperature (°C), humidity (%), and wind speed (km/h) powered by the Open-Meteo API.
- **Loading & Error States:** Handles active network requests, empty submissions, and invalid or misspelled city names cleanly.
- **Dark UI:** Minimal, dark-themed card layout styled with Tailwind CSS and Lucide icons.

## Tech Stack

- **Frontend:** React, Vite
- **Styling:** Tailwind CSS
- **HTTP Client:** Axios
- **Icons:** Lucide React
- **Data:** [Open-Meteo Geocoding & Forecast API](https://open-meteo.com/) (no API key required)

## What I Practiced

- Managing multiple UI states (`city`, `weather`, `loading`, `error`) with `useState`
- Triggering initial data fetches on mount with `useEffect`
- Chaining dependent `async/await` API requests (converting a city name to coordinates, then fetching forecast data)
- Passing state and event handlers cleanly between parent and child components via props
- Handling two-way input binding and form submission with `e.preventDefault()`

## Project Structure

```text
src/
├── components/
│   ├── CurrentWeather.jsx   # Displays city, country, temperature, humidity, and wind
│   └── Searchbar.jsx        # Controlled search input and submit button
├── App.jsx                  # State management, Axios calls, and conditional rendering
├── index.css                # Tailwind CSS import
└── main.jsx                 # App entry point
