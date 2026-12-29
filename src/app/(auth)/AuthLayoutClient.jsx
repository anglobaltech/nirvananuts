"use client";

import AuthContextProvider from "../../../contexts/AuthContext";

export default function AuthLayoutClient({ children }) {
  return <AuthContextProvider>{children}</AuthContextProvider>;
}
