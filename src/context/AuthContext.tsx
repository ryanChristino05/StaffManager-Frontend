import React, { createContext, useState, useEffect, ReactNode } from 'react';
import { JwtPayload } from '../types/auth.types';
import * as AuthService from '../services/auth.service';

type AuthContextType = {
  user: JwtPayload | null;
  setUser: React.Dispatch<React.SetStateAction<JwtPayload | null>>; // 
  login: (email: string, password: string) => Promise<void>;
  logout: () => Promise<void>;
  isLoading: boolean;
};

export const AuthContext = createContext<AuthContextType>({
  user: null,
  setUser: () => {}, // 🔹 valeur par défaut
  login: async () => {},
  logout: async () => {},
  isLoading: false,
});

type Props = {
  children: ReactNode;
};

export const AuthProvider = ({ children }: Props) => {
  const [user, setUser] = useState<JwtPayload | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  // Vérifie si un token est déjà stocké au démarrage
 useEffect(() => {
  const checkToken = async () => {
    try {
      const token = await AuthService.getToken();

      if (token) {
        const decoded = AuthService.decodeToken(token);
        decoded.mustChangePassword = (decoded.mustChangePassword as unknown as string) === 'true';
        setUser(decoded);
      }
    } catch (e) {
      console.log('CHECK TOKEN ERROR ===>', e);
    } finally {
      setIsLoading(false);
    }
  };

  checkToken();
}, []);


  // Fonction login
 const login = async (email: string, password: string) => {
  setIsLoading(true);
  try {
    // payload est déjà JwtPayload
    const payload = await AuthService.login({ email, password });

    // ⚡ convert string -> boolean si nécessaire
    const mustChangePasswordBool =
      (payload.mustChangePassword as unknown as string) === 'True';

    console.log('PAYLOAD REÇU', payload);

    setUser({
      ...payload,
      mustChangePassword: mustChangePasswordBool,
    });

  } catch (error: any) {
    console.log('LOGIN ERROR RAW ===>', error);
    console.log('LOGIN ERROR RESPONSE ===>', error?.response);
    console.log('LOGIN ERROR DATA ===>', error?.response?.data);
    throw error;
  } finally {
    setIsLoading(false);
  }
};


  // Fonction logout
  const logout = async () => {
    await AuthService.logout();
    setUser(null);
  };

  return (
    <AuthContext.Provider value={{ user, login, logout, isLoading,setUser }}>
      {children}
    </AuthContext.Provider>
  );
};
