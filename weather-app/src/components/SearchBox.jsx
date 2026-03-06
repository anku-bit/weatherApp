import { useState } from "react";
import { TextField, Button } from "@mui/material";

export default function SearchBox({searchWeather}){

const [city,setCity]=useState("");

const handleSearch = () =>{
searchWeather(city);
}

return(

<div>

<TextField
label="City Name"
variant="outlined"
onChange={(e)=>setCity(e.target.value)}
/>

<Button
variant="contained"
sx={{ml:2}}
onClick={handleSearch}
>

Search

</Button>

</div>

)

}