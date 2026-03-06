import { Card, CardContent, Typography } from "@mui/material";

export default function WeatherCard({data}){

return(

<Card sx={{maxWidth:400,mx:"auto",mt:4}}>

<CardContent>

<Typography variant="h5">
{data.name}
</Typography>

<Typography>
Temperature: {data.main.temp} °C
</Typography>

<Typography>
Humidity: {data.main.humidity} %
</Typography>

<Typography>
Wind Speed: {data.wind.speed} km/h
</Typography>

<Typography>
Weather: {data.weather[0].description}
</Typography>

</CardContent>

</Card>

)

}