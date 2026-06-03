import {
  createContext,
  useState,
} from "react";

export const AuthContext =
  createContext();

export default function AuthProvider({
  children,
}) {

  const [user, setUser] =
    useState(
      JSON.parse(
        localStorage.getItem("Authuser")
      )
    );

  const login = (data) => {

    localStorage.setItem(
      "Authuser",
      JSON.stringify(data)
    );

    setUser(data);
  };

  const logout = () => {

    localStorage.removeItem("Authuser");

    setUser(null);
  };

  return (
    <AuthContext.Provider
      value={{
        Authuser,
        login,
        logout,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}