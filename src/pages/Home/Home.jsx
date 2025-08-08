import { useQuery } from "@tanstack/react-query"
import { Filter } from "../../components/Filter"
import { PizzaCard } from "../../components/PizzaCard/PizzaCard"

import s from "./Home.module.css"
import { fetchPizzas } from "../../services/pizza/pizza.service"
import { useState } from "react"

export const Home = () => {
	const [page, setPage] = useState(1)

	const [category, setCategory] = useState(1)

	const { data } = useQuery({
		queryKey: ["Pizzas", page, category],
		queryFn: () => fetchPizzas({ limit: 5, page: page, category: category !== 1 ? category : undefined }),
	})

	const totalPages = Math.ceil(data?.meta.total_items / 5) || 0
	const onChangeCategory = (id) => {
		setPage(1)
		setCategory(id)
	}
	return (
		<div className={s.home}>
			<div className={s.filter}>
				<Filter onChangeCategory={(id) => onChangeCategory(id)} />
			</div>
			<div>
				<button disabled={page === 1} onClick={() => setPage((prev) => prev - 1)}>
					Prev
				</button>
				{page}
				<button disabled={totalPages === page} onClick={() => setPage((prev) => prev + 1)}>
					Next
				</button>
			</div>
			<h2 className={s.title}>Все пиццы</h2>
			<div className={s.pizzas}>
				{data?.items.map((pizza) => (
					<PizzaCard
						key={pizza.id}
						id={pizza.id}
						name={pizza.name}
						sizes={pizza.sizes}
						types={pizza.types}
						price={pizza.price}
						image={pizza.img}
					/>
				))}
			</div>
		</div>
	)
}
