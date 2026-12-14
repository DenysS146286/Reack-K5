import { createContext, useContext, useState } from 'react';
import { loginRequest } from '../api/auth.js';

const AuthContext = createContext(null);

function readStoredUser() {
  const saved = localStorage.getItem('user');
  return saved ? JSON.parse(saved) : null;
}

export function AuthProvider({ children }) {
  const [user, setUser] = useState(readStoredUser);

  async function login(loginValue, haslo) {
    const loggedUser = await loginRequest(loginValue, haslo);
    setUser(loggedUser);
    localStorage.setItem('user', JSON.stringify(loggedUser));
  }

  function logout() {
    setUser(null);
    localStorage.removeItem('user');
  }

  return (
    <AuthContext.Provider value={{ user, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  return useContext(AuthContext);
}
