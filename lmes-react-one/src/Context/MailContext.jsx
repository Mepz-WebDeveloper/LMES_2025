import { createContext, useState } from "react";

export const MailContext = createContext();
export const MailProvider = ({ children }) => {
  const [count, setCount] = useState(0);
  return (
    <MailContext.Provider value={{ count, setCount }}>
      {children}
    </MailContext.Provider>
  );
};
