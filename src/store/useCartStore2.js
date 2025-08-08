import { create } from "zustand";

export const useCartStore = create((set, get) => ({
  cart: [],
  hide: false,

  addToCart: (pizza, selectedType, selectedSize) => {
    const { cart } = get();
    const findCartItem = cart.find(
      (item) =>
        item.size === selectedSize &&
        item.type === selectedType &&
        item.id === pizza.id
    );

    if (findCartItem) {
      const updatedCart = cart.map((item) =>
        item === findCartItem ? { ...item, count: item.count + 1 } : item
      );
      set({ cart: updatedCart });
      set({ hide: true });
    } else {
      const newItem = {
        id: pizza.id,
        name: pizza.name,
        img: pizza.img,
        type: selectedType,
        size: selectedSize,
        price: pizza.price,
        count: 1,
      };
      set({ cart: [...cart, newItem] });
    }
  },

  clearCart: () => set({ cart: [] }),

  totalCount: () => {
    const { cart } = get();
    return cart.reduce((acc, item) => acc + item.count, 0);
  },

  totalPrice: () => {
    const { cart } = get();
    return cart.reduce((acc, item) => acc + item.price * item.count, 0);
  },

  removeCart: (index) => {
    const { cart } = get();
    const filteredCart = cart.filter((_, idx) => idx !== index);
    set({ cart: filteredCart });
    
  },

  plusCount: (index) => {
    const { cart } = get();
    cart[index].count += 1;
    set({ cart: [...cart] });
  },

  minusCount: (index) => {
    const { cart } = get();
    cart[index].count -= 1;
    set({ cart: cart.filter((item) => item.count > 0) });
  },

  // 🆕 Получаем количество пиццы по id, типу и размеру
  getItemCount: (id, type, size) => {
    const { cart } = get();
    const item = cart.find(
      (item) => item.id === id && item.type === type && item.size === size
    );
    return item ? item.count : 0;
  },
}));
