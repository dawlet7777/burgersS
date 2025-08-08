import axios from "axios"

export const fetchPizzas = async (params) => {
	const res = await axios.get("https://779aa983e4684ef2.mokky.dev/pizzas", { params })
	return res.data
}

export const fetchSinglePizza = async (id) => {
	const res = await axios.get(`https://779aa983e4684ef2.mokky.dev/pizzas/${id}`)
	return res.data
}
