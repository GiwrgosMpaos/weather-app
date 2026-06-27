/* eslint-disable no-unused-vars */
import {React, useState, useEffect} from "react";
import Header from "./components/Header";
import SearchBar from "./components/SearchBar";
import Card from "./components/Card";

function App() {

  const [ weather,setWeather ] = useState(null);
  const [ loading, setLoading ] = useState(false);
  const [ error, setError ] = useState(null);

  useEffect(()=>{
    fetchWeather("Athens");
  },[]);
  async function fetchWeather(city) {
    try {
    const apiKey = import.meta.env.VITE_API_KEY;
    const cleanCity = city.trim().toLowerCase();
    const response = await fetch(`http://api.openweathermap.org/geo/1.0/direct?q=${cleanCity}&appid=${apiKey}`);
    const data = await response.json();
    if (data.length === 0) {
    setError("City not found. Please try again.");
    return;
}
    const lat = data[0].lat;
    const lon = data[0].lon;

    const weatherResponse = await fetch(`https://api.openweathermap.org/data/2.5/weather?lat=${lat}&lon=${lon}&appid=${apiKey}`);
    const weatherData = await weatherResponse.json();
    setWeather(weatherData);
    console.log(weatherData);
  }  catch (error) {
    setError("Something went wrong! Please try again.")
  }
  }

  console.log(weather);

  return(
  <div>
  <Header/>
  <div className="dashboard">
    <SearchBar onSearch={fetchWeather}/>
    <div className="card-dash">
      {(weather) && ( <div>
      <div className="top-row row">
        <Card/>
        <Card/>
      </div>
      <div className="bottom-row row">
        <Card/>
        <Card/>
      </div>
      </div>)}
    </div>
  </div>
  </div>
  );
}

export default App
