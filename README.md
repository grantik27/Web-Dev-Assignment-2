# 🌦️ Async Weather Tracker

A simple web application that fetches real-time weather data using **Vanilla JavaScript** and demonstrates **asynchronous programming concepts** like `async/await`, Promises, and the Event Loop.

---

## 📌 Project Overview

This project allows users to:
- Search weather by city name  
- View temperature and wind speed  
- Store and reuse previous searches  
- Understand how asynchronous JavaScript works internally  

---

## 🚀 Features

### 🔍 Weather Search
- Enter a city name
- Fetch real-time weather data
- Display:
  - City Name  
  - Temperature  
  - Wind Speed  

### ⚡ Asynchronous Programming
- Uses `async/await` for API calls  
- Demonstrates `.then()` and `.catch()`  
- Includes proper error handling  

### ❌ Error Handling
- Invalid city names handled gracefully  
- Network/API errors displayed to user  

### 💾 Local Storage
- Saves search history  
- Displays recent searches on page load  
- Click on history to fetch weather again  

### 🔄 Event Loop Analysis
- Console logs added to observe:
  - Execution order  
  - Async vs Sync behavior  

---

## 🛠️ Tech Stack

- HTML5  
- CSS3  
- Vanilla JavaScript (No frameworks)

---

## 🌐 APIs Used

### 1. Geocoding API
Used to convert city name → latitude & longitude  

https://geocoding-api.open-meteo.com/v1/search?name=city

### 2. Weather API
Used to fetch weather using coordinates  

https://api.open-meteo.com/v1/forecast?latitude=XX&longitude=YY&current_weather=true

✅ No API key required  
✅ Completely free  

---

## 📁 Project Structure

weather-tracker/
│── index.html
│── style.css
│── script.js
│── README.md

---

## ▶️ How to Run

1. Download or clone the repository  
2. Open `index.html` in browser  
3. Enter a city name  
4. Click **Search**  

---

## 🧠 Concepts Covered

- Asynchronous JavaScript  
- Fetch API  
- Promises  
- async/await  
- try...catch  
- DOM Manipulation  
- Local Storage  
- Event Loop  

---

## 🎯 Assignment Objectives Covered

✔ Fetch API using async/await  
✔ Promise handling (.then/.catch)  
✔ Error handling  
✔ Local storage implementation  
✔ Event loop analysis using console logs  
✔ Clean UI and structured code  

---

## 📊 Evaluation Criteria

- Functionality – ✔ Implemented  
- UI – ✔ Simple & clean  
- Code Quality – ✔ Structured and readable  

---

## 📌 Note

This project is built using only **Vanilla JavaScript** as per assignment restrictions. No external libraries or frameworks are used.