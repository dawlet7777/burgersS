import s from "./CartItem.module.css"
export const CartItem = ({ name, size, type,onPlus,onMinus, onRemove, count, img, price }) => {

	return (
		<div className={s.root}>
			<img className={s.img} src={img} alt="cart" />
			<div className={s.info}>
				<h2 className={s.title}>{name}</h2>
				<p className={s.text}>
					{type} тесто, {size} см.
				</p>
			</div>
			<div className={s.counter}>
				<button onClick={onMinus} className={s.btn}>-</button>
				<span>{count}</span>
				<button onClick={onPlus} className={s.btn}>+</button>
			</div>
			<div className={s.price}>{count * price} uzs</div>
			<button onClick={onRemove} className={`${s.btn} ${s.close}`}>
				x
			</button>
		</div>
	)
}
