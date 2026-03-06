import { useState } from "react";
import SearchBox from "./components/SearchBox";
import WeatherCard from "./components/weatherCard";
import { getWeather } from "./services/weatherService";
import { Container, Typography } from "@mui/material";
import "./App.css";

function App(){

const [weather,setWeather]=useState(null);

const searchWeather = async (city)=>{

const data = await getWeather(city);
setWeather(data);

}

return(

<Container>

<Typography
variant="h3"
align="center"
sx={{mt:4}}
>

Weather App

</Typography>

<SearchBox searchWeather={searchWeather}/>

{weather && <WeatherCard data={weather}/>}

</Container>

)

}

export default App;