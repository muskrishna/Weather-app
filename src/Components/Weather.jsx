import React, {  useEffect, useRef, useState } from "react";
import serch_icon from "../assets/search.png";
import clear_icon from "../assets/clear.png";
import cloud_icon from "../assets/clouds.png";
import drizzle_icon from "../assets/drizzle.png";
import rain_icon from "../assets/rain.png";
import snow_icon from "../assets/snow.png";
import wind_icon from "../assets/wind.png";
import humidity_icon from "../assets/humidity.png";
import mist_icon from "../assets/mist.png";

function Weather() {

  const allIcons = {
    "01d":clear_icon,
    "01n":clear_icon,
    "02d":cloud_icon,
    "02n":cloud_icon,
    "03d":cloud_icon,
    "03n":cloud_icon,
    "04d":drizzle_icon,
    "04n":drizzle_icon,
    "09d":rain_icon,
    "09n":rain_icon,
    "10d":rain_icon,
    "10n":rain_icon,
    "13d":snow_icon,
    "13n":snow_icon,
    "50d":mist_icon,
    "50n":mist_icon
    
  }
  const [wetherData, setWeatherData] = useState(false);

  const inputRef=useRef();

  const search = async (city) => {
    if(city===""){
      return alert("Please enter city name");
    }
    try {
      const url = `https://api.openweathermap.org/data/2.5/weather?q=${city}&units=metric&appid=093bd2240589a20d1f7bff2ed8947227`;
      const response = await fetch(url);
      const data = await response.json();
      if(!response.ok){
        alert(data.message);
        return;
      }

      const icon=allIcons[data.weather[0].icon]||clear_icon;

      setWeatherData({
        temp: data.main.temp,
        humidity: data.main.humidity,
        wind: data.wind.speed,
        name: data.name,
        icon:icon
      });

      
    } catch (err) {
     setWeatherData(false);
     console.error("Error fetching weather data:", err);
    }
  };
  
  
  return (
    <div className=" place-self-center p-10 rounded-[10px] bg-gradient-to-br from-[#2f4680] to-[#500ae4] flex flex-col items-center">
      <div className="flex items-center gap-1">
        <input
          type="text"
          placeholder="Enter your city" ref={inputRef}
          className="h-[50px] border-none outline-none rounded-full pl-6 text-[#626262] bg-[#ebfffc] text-[18px]"
        />
        <img onClick={()=>search(inputRef.current.value)}
          src={serch_icon}
          alt=""
          className="w-[50px] p-[15px] rounded-full bg-[#ebfffc] cursor-pointer"
        />
      </div>
{wetherData?<>
<img src={wetherData.icon} alt="" className="w-[150px] my-[30px]" />

      <p className="text-white text-[80px] leading-none">
        {" "}
        {`${Math.floor(wetherData.temp)}`}°C
      </p>
      <p className="text-white text-[40px]">{wetherData.name}</p>

      <div className="w-full mt-10 text-white flex justify-between">
        <div className="flex items-start gap-3 text-[22px]">
          <img src={humidity_icon} alt="" className="w-[26px] mt-[10px]" />
          <div>
            <p>{wetherData.humidity}%</p>
            <span className="block text-[16px]">Humidity</span>
          </div>
        </div>

        <div className="flex items-start gap-3 text-[22px]">
          <img src={wind_icon} alt="" className="w-[26px] mt-[10px]" />
          <div>
            <p>{wetherData.wind} km/h</p>
            <span className="block text-[16px]">Wind Speed</span>
          </div>
        </div>
      </div></>:<></>}
      
    </div>
  );
}

export default Weather;
