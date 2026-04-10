const apikey="4df4e30a73291914b9acd666ee8a8326";
const apiUrl="https://api.openweathermap.org/data/2.5/weather?&units=metric&q=";

const searchBox=document.querySelector(".search input")
const searchBtn=document.querySelector(".search i")
const weathericon=document.querySelector(".weather-icon")

async function checkWeather(city){
    const response=await fetch(apiUrl + city+ `&appid=${apikey}`);
    let data= await response.json();
    console.log(data);

    document.querySelector(".city").innerHTML=data.name;
    document.querySelector(".temp").innerHTML=Math.round(data.main.temp) + "°C";
    document.querySelector(".humidity").innerHTML=data.main.humidity + "%";
    document.querySelector(".wind").innerHTML=data.wind.speed + "km/h";

    if(data.weather[0].main=="clouds"){
        weathericon.src ="clouds.png"
    }
    else if(data.weather[0].main=="Rain"){
        weathericon.src="heavy-rain.png"
    }
    else if(data.weather[0].main=="Drizzle"){
        weathericon.src="drizzle.png"
    }
   else if(data.weather[0].main=="Mist"){
        weathericon.src="fog.png"
    }

    document.querySelector(".weather").style.display="block";
}
searchBtn.addEventListener("click",function(){
         checkWeather(searchBox.value);
})
