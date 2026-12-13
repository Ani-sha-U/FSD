function getWeather()
{
    const city = document.getElementById("city").value.trim();
    fetch("weather.json")
    .then(res=>res.json())
    .then(data=>{
        const weather=data.find(x=>x.city.toLowerCase()===city.toLowerCase());
        document.getElementById("result").innerHTML= weather?
        `${weather.city}<br>
        Temperature: ${weather.temperature}°C<br>
        Humidity: ${weather.humidity}%<br>
        Condition: ${weather.condition}`:
        "City not found";
    })
    .catch(()=>
    {
        document.getElementById("result").innerHTML = "Error fetching weather data";
    })
}