import React, { useState } from "react";
import Usercontext from "./Usercontext";

export default function UserContextProvider({ children }) {

  const storedUser = localStorage.getItem("user");

  const [user, setUser] = useState(
    storedUser ? JSON.parse(storedUser) : null
  );

  const login = (userdata) => {
    localStorage.setItem("user", JSON.stringify(userdata));
    setUser(userdata);
  };

  const logout = () => {
    localStorage.removeItem("user");
    setUser(null);
  };

  return (
    <Usercontext.Provider value={{ user, login, logout }}>
      {children}
    </Usercontext.Provider>
  );
}
