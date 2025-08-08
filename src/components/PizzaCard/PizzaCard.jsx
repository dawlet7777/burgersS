import { useState } from "react"
import { Link } from "react-router"
import { useCartStore } from "../../store/useCartStore2"
import s from "./PizzaCard.module.css"

export const PizzaCard = ({ id, name, image, sizes, types, price }) => {
	const { addToCart, getItemCount } = useCartStore()
	const [activeType, setActiveType] = useState(types[0])
	const [activeSize, setActiveSize] = useState(sizes[0])

	return (
		<div className={s.card}>
			<Link to={`/pizza/${id}`}>
				<img className={s.img} src={image} alt="Pizza" />
				<h2 className={s.title}>{name}</h2>
			</Link>
			<div className={s.selector}>
				<div className={s.types}>
					{types.map((type) => (
						<div
							key={type}
							onClick={() => setActiveType(type)}
							className={`${s.type} ${activeType === type ? s.active : ""}`}
						>
							{type}
						</div>
					))}
				</div>
				<div className={s.sizes}>
					{sizes.map((size) => (
						<div
							key={size}
							onClick={() => setActiveSize(size)}
							className={`${s.size} ${activeSize === size ? s.active : ""}`}
						>
							{size} см.
						</div>
					))}
				</div>
			</div>
			<div className={s.bottom}>
				<span className={s.price}>от {price} UZS</span>
				<button
					onClick={() => addToCart({ id, name, img: image, price }, activeType, activeSize)}
					className={s.btn}
				>
					+ Добавить{""}
					{getItemCount(id, activeType, activeSize) > 0 && (
						<span className={s.count}>{getItemCount(id, activeType, activeSize)}</span>
					)}
				</button>
			</div>
		</div>
	)
}
