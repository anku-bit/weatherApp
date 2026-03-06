import axios from "axios";

const API_KEY = "d327247237b786a1986811fc7c4a3aea";

export const getWeather = async (city) => {

const response = await axios.get(
`https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${API_KEY}&units=metric`
);

return response.data;

};