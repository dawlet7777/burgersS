import { useQuery } from "@tanstack/react-query"
import { useNavigate, useParams } from "react-router"
import { fetchSinglePizza } from "../../services/pizza/pizza.service"

export const Pizza = () => {
	const { id } = useParams()
	const navigate = useNavigate()

	const { data } = useQuery({
		queryKey: ["pizza", id],
		queryFn: () => fetchSinglePizza(id),
		enabled: !!id,
	})

	return (
		<div>
			<button onClick={() => navigate(-1)}>НАЗАД | Orqaga</button>
			ТОЛЫКРАК ИНФОРМАЦИЯ
			<h2>{data?.name}</h2>
		</div>
	)
}
