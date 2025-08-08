import { CartItem } from "../../components/CartItem/CartItem"
import cartSvg from "../../assets/img/cart.svg"
import trashSvg from "../../assets/img/trash.svg"
import s from "./Cart.module.css"
import { useNavigate } from "react-router"
import { useCartStore } from "../../store/useCartStore2"

export const Cart = () => {
	const navigate = useNavigate()
	const { cart, clearCart, totalCount,plusCount,minusCount, totalPrice, removeCart } = useCartStore()

	return (
		<div className={s.root}>
			<CartTop onClear={clearCart} />
			{cart.map((item, index) => (
				<CartItem
					key={index}
					onRemove={() => removeCart(index)}
					onPlus={()=>plusCount(index)}
					onMinus={()=>minusCount(index)}
					name={item.name}
					price={item.price}
					img={item.img}
					count={item.count}
					size={item.size}
					type={item.type}
				/>
			))}

			<div className={s.bottom}>
				<div className={s.info}>
					<p>
						Всего пицц: <span className={s.count}>{totalCount()} шт</span>
					</p>
					<p>										
						Сумма заказа: <span className={s.price}>{totalPrice()} UZS</span>
					</p>
				</div>
				<div className={s.group}>
					<button onClick={() => navigate("/")} className={`${s.btn} ${s.back}`}>
						{"<"} Вернуться назад
					</button>
					<button disabled={cart.length===0} onClick={()=>navigate("/checkout")} className={`${s.btn} ${s.pay}`}>Оплатить сейчас</button>
				</div>
			</div>
		</div>
	)
}

/*************  ✨ Windsurf Command ⭐  *************/
/**
 * A functional component that renders a header for the shopping cart.
 * @param {Object} props - The component's props.
 * @param {Function} props.onClear - A function to call when the user wants to clear the cart.
 * @returns {ReactElement} A React element representing the component.
 */
/*******  d4064302-7c20-4c02-9a84-9261ce3340fb  *******/
const CartTop = ({ onClear }) => {
	return (
		<div className={s.top}>
			<h3 className={s.title}>
				<img className={s.titleImg} src={cartSvg} width={29} height={29} alt="" />
				Корзина
			</h3>
			<button onClick={onClear} className={s.clear}>
				<img className={s.clearImg} src={trashSvg} width={20} height={20} alt="" />
				Очистить Корзину
			</button>
		</div>
	)
}
 