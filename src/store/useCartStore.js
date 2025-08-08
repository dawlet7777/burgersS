import { create } from "zustand"

export const useCartStore = create((set, get) => ({
	cart: [],
	addToCart: (pizza, selectedType, selectedSize) => {
		const { cart } = get()
		const existing = cart.find(
			(item) => item.id === pizza.id && item.type === selectedType && item.size === selectedSize
		)

		if (existing) {
			const updatedCart = cart.map((item) => (item === existing ? { ...item, count: item.count + 1 } : item))
			set({ cart: updatedCart })
		} else {
			const newItem = {
				id: pizza.id,
				name: pizza.name,
				img: pizza.img,
				type: selectedType,
				size: selectedSize,
				price: pizza.price,
				count: 1,
			}
			set({ cart: [...cart, newItem] })
		}
	},
	increaseCount: (index) => {
		const cart = [...get().cart]
		cart[index].count += 1
		set({ cart })
	},
	decreaseCount: (index) => {
		const cart = [...get().cart]
		if (cart[index].count > 1) {
			cart[index].count -= 1
		} else {
			cart.splice(index, 1)
		}
		set({ cart })
	},
	removeItem: (index) => {
		const cart = [...get().cart]
		cart.splice(index, 1)
		set({ cart })
	},

	clearCart: () => set({ cart: [] }),
	totalPrice: () => {
		return get().cart.reduce((acc, item) => acc + item.price * item.count, 0)
	},
	totalCount: () => {
		return get().cart.reduce((acc, item) => acc + item.count, 0)
	},
	getPizzaCountById: (id) => {
		return get()
			.cart.filter((item) => item.id === id)
			.reduce((acc, item) => acc + item.count, 0)
	},
}))
