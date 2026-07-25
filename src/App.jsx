/* eslint-disable no-unused-vars */
import {React, useState, useEffect} from "react";
import Header from "./components/Header";
import SearchBar from "./components/SearchBar";
import Card from "./components/Card";
import { DropSimpleIcon, WindIcon } from "@phosphor-icons/react";

function App() {

  const [ weather,setWeather ] = useState(null);
  const [ loading, setLoading ] = useState(false);
  const [ error, setError ] = useState(null);
  const [ searchedCity, setSearchedCity ] = useState();
  async function fetchWeather(city) {
    setError(null);
    try {
    const apiKey = import.meta.env.VITE_API_KEY;
    const cleanCity = city.trim().toLowerCase();
    const response = await fetch(`https://api.openweathermap.org/geo/1.0/direct?q=${cleanCity}&appid=${apiKey}`);
    const data = await response.json();
    if (data.length === 0) {
    setError("City not found. Please try again.");
    setWeather(null);
    return;
    }
    setSearchedCity(`${data[0].name}, ${data[0].country}`);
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
  <Header city={searchedCity}/>
  <div className="dashboard">
    <SearchBar onSearch={fetchWeather}/>
    {error ? <p className="error">{error}</p> :
    <div className="card-dash">
      {(weather) && ( <div>
      <div className="top-row row">
        <Card // MAIN TEMPERATURE CARD
        number={Math.round(weather.main.temp - 273.15)}
        icon={`https://openweathermap.org/img/wn/${weather.weather[0].icon}@2x.png`}
        condition={weather.weather[0].main}
        />
        <Card // FEELS LIKE CARD
        number={Math.round(weather.main.feels_like - 273.15)}
        icon={`https://openweathermap.org/img/wn/${weather.weather[0].icon}@2x.png`}
        condition={"Feels Like"}
        />
      </div>
      <div className="bottom-row row">
        <Card // HUMIDITY CARD
        number={weather.main.humidity}
        icon={<DropSimpleIcon size={120} weight="fill" color="#2b2b2b"/>}
        condition={"Humidity"}
        />
        <Card // WIND SPEED CARD
        number={Math.round(weather.wind.speed * 3.6)}
        icon={<WindIcon size={120} weight="fill" color="#2b2b2b"/>}
        condition={"Wind Speed"}
        />
      </div>
      </div>)}
    </div>}
  </div>
  </div>
  );
}

export default App
