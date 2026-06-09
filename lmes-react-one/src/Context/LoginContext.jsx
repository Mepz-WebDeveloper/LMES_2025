import { createContext, useState } from "react";

export const LoginContext = createContext();
const isLoggedInLocal = localStorage.getItem("isLoggedValue");
export const LoginProvider = ({ children }) => {
  const [isLoggedIn, setIsLoggedIn] = useState(
    isLoggedInLocal == "true" ? true : false,
  );
  const [userName, setUserName] = useState("");
  const [count, setCount] = useState(0);
  return (
    <LoginContext.Provider
      value={{
        isLoggedIn,
        setIsLoggedIn,
        setUserName,
        userName,
        count,
        setCount,
      }}
    >
      {children}
    </LoginContext.Provider>
  );
};
