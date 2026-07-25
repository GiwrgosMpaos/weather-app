# React Weather App

A responsive weather dashboard built with React and Vite, pulling live data
from the OpenWeatherMap API. This project focuses on the parts most frontend
tutorials skip: asynchronous state handling, reusable component architecture,
and honest UX around ambiguous data.

## 🌐 Live Demo

Check out the live application here: https://weatherapp.dgmastudios.com

## 🛠️ Tech Stack

- **Framework:** React (Vite)
- **Styling:** Modern CSS3 (Flexbox, Custom Properties, Media Queries)
- **Data:** OpenWeatherMap REST API (Geocoding + Current Weather)
- **Icons:** Phosphor Icons
- **Deployment:** Vercel

## ⚙️ Core Features

- **Async State Management:** Handles the full request lifecycle — loading,
  success, and error states — using React hooks (`useState`, `useEffect`).
- **Reusable Components:** A single presentational Card component, driven
  entirely by props, renders multiple data types (temperature, humidity,
  wind, condition).
- **Honest Location Handling:** Displays the geocoded location the API actually
  resolved, rather than echoing the raw search text — so ambiguous searches
  never silently mislead the user.
- **Error Handling:** Gracefully handles invalid city searches and network
  failures with clear user-facing messages.
- **Responsive Design:** Fully fluid layout from desktop down to mobile,
  built with Flexbox and CSS media queries.

## 🚀 Getting Started

​```bash
# Clone the repository
git clone https://github.com/GiwrgosMpaos/weather-app.git

# Move into the project
cd weather-app

# Install dependencies
npm install

# Run the development server
npm run dev
​```

## 🔑 Environment Variables

<!-- PICK ONE and DELETE the other -->

<!-- VERSION A — key still in the frontend -->
Create a `.env` file in the project root:

​```
VITE_API_KEY=your_api_key_here
​```

<!-- VERSION B — serverless proxy, key server-side -->
The OpenWeatherMap API key is handled server-side via a serverless function
and is never exposed to the browser. Set it in your host's dashboard:

​```
API_KEY=your_api_key_here
​```
