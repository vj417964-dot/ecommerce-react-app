import { createContext, useContext, useMemo } from "react";
import useLocalStorage from "../hooks/useLocalStorage";

const OrdersContext = createContext();

export const OrdersProvider = ({ children }) => {
  const [orders, setOrders] = useLocalStorage("orders", []);

  const placeOrder = (order) => {
    const newOrder = {
      ...order,
      id: Date.now().toString(),
      status: "Placed",
      placedAt: new Date().toISOString(),
    };
    setOrders([newOrder, ...orders]);
    return newOrder;
  };

  const value = useMemo(() => ({ orders, placeOrder }), [orders]);

  return <OrdersContext.Provider value={value}>{children}</OrdersContext.Provider>;
};

export const useOrders = () => useContext(OrdersContext);
