// src/services/auth.service.ts
import { loginApi ,changePasswordApi} from '../api/auth.api';
import { LoginRequest, LoginResponse, JwtPayload } from '../types/auth.types';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { jwtDecode } from 'jwt-decode';
// ✅ import correctimport jwtDecodeLib from 'jwt-decode';

// Wrapper typé pour jwtDecode

export const decodeToken = (token: string): JwtPayload => {
  return jwtDecode<JwtPayload>(token);
};
// Fonction pour se connecter
// auth.service.ts
export const login = async (data: LoginRequest): Promise<JwtPayload> => {
  const response: LoginResponse = await loginApi(data);

  await AsyncStorage.setItem('token', response.token);

  const raw = jwtDecode<any>(response.token);

  const user: JwtPayload = {
    email: raw.email,
    role: raw.role,
    employeeId: raw.EmployeeId ? Number(raw.EmployeeId) : undefined,
    mustChangePassword: raw.mustChangePassword === 'true', // ✅ ICI
  };

  console.log('JWT NORMALISÉ ===>', user);

  return user;
};


// Récupérer le token stocké
export const getToken = async (): Promise<string | null> => {
  return await AsyncStorage.getItem('token');
};

// Supprimer le token (déconnexion)
export const logout = async () => {
  await AsyncStorage.removeItem('token');
};

export const changePassword = async (oldPassword: string, newPassword: string) => {
  return await changePasswordApi(oldPassword, newPassword);
}
