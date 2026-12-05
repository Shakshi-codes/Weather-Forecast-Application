let sbtn=document.getElementById("search_btn");
sbtn.addEventListener("click",()=>{
    let city=document.getElementById("input_city").value;
    let scity=city.toLowerCase().trim();
    
    


    if(scity===""){
        alert("Enter the City Name");
        return;
    }

    const apikey="0d17148125a2e888d1adafdd7afb285e";
    const url=`https://api.openweathermap.org/data/2.5/weather?q=${scity}&appid=${apikey}&units=metric`;
    console.log(url);
    getWeather(url);
    
    

})

async function getWeather (url){
    const response=await fetch(url);
    const data=await response.json();
    document.getElementById("cityName").textContent =
        "City: " + data.name;

    document.getElementById("temp").textContent =
        "Temperature: " + data.main.temp + " °C";

    document.getElementById("humidity").textContent =
        "Humidity: " + data.main.humidity + "%";

    document.getElementById("wind").textContent =
        "Wind Speed: " + data.wind.speed + " m/s";

    document.getElementById("description").textContent =
        "Weather: " + data.weather[0].description;
    
}
    