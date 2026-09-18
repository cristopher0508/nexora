import React, { createContext, useContext, useState, useEffect } from 'react';

export interface Product {
    id:number,
    Product_name:string,
    product_photo: string,
    price: number,
    quantity: number,
    author_id: number
}

type CartContexType = {
    cart : Product[];
    addToCart: (product: Product)=>void;
}

type CartProviderProps = {
    children : React.ReactNode;
}

const CartContext = createContext<CartContexType | undefined>(undefined);

export const CartProvider = ({children}: CartProviderProps)=>{
    const [cart, setCart] = useState<Product[]>([]);
    useEffect(() => {
    const savedCart = localStorage.getItem("cart");

    if (savedCart) {
      setCart(JSON.parse(savedCart));
    }
  }, []);

   useEffect(() => {
    localStorage.setItem("cart", JSON.stringify(cart));
  }, [cart]);

   const addToCart = (product: Product) => {
  setCart((prevCart) => {
    const existingProduct = prevCart.find(
      (item) => item.id === product.id
    );

    if (existingProduct) {
      return prevCart.map((item) =>
        item.id === product.id
          ? { ...item, quantity: item.quantity + 1 }
          : item
      );
    }

    return [...prevCart, product];
  });
};

    return (
    <CartContext.Provider value={{cart, addToCart}}>
        {children}
    </CartContext.Provider>
)
};

export const useCart = () => {
  const context = useContext(CartContext);

  if (!context) {
    throw new Error("useCart must be used within CartProvider");
  }

  return context;
};

