import { createContext, useState } from "react";

export const Cartt = createContext(true);

export default function CartChangerContext({ children }) {
  const [isChange, setIsChange] = useState(true);
  return (
    <Cartt.Provider value={{ isChange, setIsChange }}>{children}</Cartt.Provider>
  );
}
