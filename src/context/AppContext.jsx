import { createContext, useState } from "react";

export const AppContext = createContext({
  theme: "light",
  users: [],
  toggleTheme: () => { },
});

export const AppProvider = ({ children }) => {
  const [theme, setTheme] = useState("light");

  const [users] = useState([
    { id: 1, name: "Alice", email: "alice@example.com", role: "Admin" },
    { id: 2, name: "Bob", email: "bob@example.com", role: "User" },
    { id: 3, name: "Charlie", email: "charlie@example.com", role: "Moderator" },
  ]);

  const toggleTheme = () => {
    setTheme((prev) => (prev === "light" ? "dark" : "light"));
  };

  const value = {
    theme,
    users,
    toggleTheme,
  };

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
};
