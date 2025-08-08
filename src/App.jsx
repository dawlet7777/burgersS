import { Route, Routes } from "react-router"
import { Layout } from "./components/layout/Layout"
import { Cart } from "./pages/Cart/Cart"
import { Home } from "./pages/Home/Home"
import { Pizza } from "./pages/Pizza/Pizza"
import { AdminLayout } from "./components/layout/AdminLayout"
import { HomeAdmin } from "./pages/Admin/HomeAdmin"
import { OrdersAdmin } from "./pages/Admin/OrdersAdmin"
import { StatsAdmin } from "./pages/Admin/StatsAdmin"
import { Paying } from "./pages/Cart/Paying"

function App() {
	return (
		<div className="app">
			<Routes> 
				<Route path="/" element={<Layout />}>
					<Route index element={<Home />} />
					<Route path="/cart" element={<Cart />} />
					<Route path="/pizza/:id" element={<Pizza />} />
					<Route path="/checkout" element={<Paying/>}/>
				</Route>
				<Route path="/admin" element={<AdminLayout />}>
					<Route index element={<HomeAdmin />} />
					<Route path="orders" element={<OrdersAdmin />} />
					<Route path="stats" element={<StatsAdmin />} />
				</Route>
			</Routes>
		</div>
	)
}

export default App
