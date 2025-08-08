import { useState } from "react"

const items = [
	{ id: 1, name: "Все" },
	{
		id: 2,
		name: "Мясные",
	},
	{
		id: 3,
		name: "Вегетарианская",
	},
	{
		id: 4,
		name: "Гриль    ",
	},
	{
		id: 5,
		name: "Острые",
	},
	{
		id: 6,
		name: "Закрытые",
	},
]

export const Filter = ({ onChangeCategory }) => {
	const [activeId, setActiveId] = useState(1)
	const handleChange = (id) => {
		onChangeCategory(id)
		setActiveId(id)
	}
	return (
		<div className="filter">
			{items.map((item) => (
				<div
					key={item.id}
					onClick={() => handleChange(item.id)}
					className={`filter-item ${activeId === item.id ? "active" : ""}`}
				>
					{item.name}
				</div>
			))}
		</div>
	)
}
