import { useQuery } from "@tanstack/react-query"
import { fetchPizzas } from "../../services/pizza/pizza.service"
import { PizzaCard } from "../../components/PizzaCard/PizzaCard"
import { PizzaAdminCard } from "../../components/PizzaCard/PizzaAdminCard"

export const HomeAdmin = () => {
	const { data } = useQuery({ queryKey: ["pizzalar"], queryFn: () => fetchPizzas() })

	return (
		<>
			<div style={{ display: "flex", flexWrap: "wrap", gap: 20 }}>
				{data?.map((pizza) => (
					<PizzaAdminCard key={pizza.id} name={pizza.name} img={pizza.img} />
				))}
			</div>
		</>
	)
}
