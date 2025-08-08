import LogoSvg from "./pizza-logo.svg"
import CartSvg from "../../assets/img/cart.svg"
import { Link } from "react-router"
import { useCartStore } from "../../store/useCartStore2"

export const Header = () => {
	const {totalPrice,totalCount} = useCartStore()
	return (
		<header>
			<div className="container header">
				<Logo />
				<Link to="/cart">
					<div className="header-btns">
						<button className="header-btn header-btn-price">{totalPrice()} UZS</button>
						<span className="header-btn-line"></span>
						<button className="header-btn header-btn-cart">
							<img src={CartSvg} alt="cart" /> {totalCount()}
						</button>
					</div>
				</Link>
			</div>
		</header>
	)
}

const Logo = () => {
	return (
		<Link to={"/"}>
			<div className="logo">
				<img src={LogoSvg} alt="Logo" />
				<div>
					<h1 className="logo-title">REACT PIZZA</h1>
					<p className="logo-subtitle">самая вкусная пицца во вселенной</p>
				</div>
			</div>
		</Link>
	)
}
