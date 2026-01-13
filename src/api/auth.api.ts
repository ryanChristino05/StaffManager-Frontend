// src/api/auth.api.ts

// Requêtes Auth (login, change password)


import axiosInstance from './axiosInstance';
import { LoginRequest, LoginResponse } from '../types/auth.types';

// Fonction pour appeler l'API login
export const loginApi = async (data: LoginRequest): Promise<LoginResponse> => {
  try {
    const response = await axiosInstance.post<LoginResponse>('/auth/login', data);
    return response.data;
  } catch (error: any) {
    // Gestion simple des erreurs
    throw new Error(error.response?.data?.message || 'Erreur lors du login');
  }
};
export const changePasswordApi = async (oldPassword: string, newPassword: string) => {
  const res = await axiosInstance.post('/auth/change-password', {
    oldPassword,
    newPassword
  });
  return res.data;
};

// Wrapper pour l'écran (accepte currentPassword et newPassword)
export const changePassword = async (data: {
  currentPassword: string;
  newPassword: string;
  userId?: number;
}) => {
  return changePasswordApi(data.currentPassword, data.newPassword);
};
// src/api/auth.api.ts
export const resetPasswordByAdminApi = async (userId: number): Promise<string> => {
  try {
    const res = await axiosInstance.post(`/auth/admin/reset-password/${userId}`);
    return res.data.tempPassword; // retourne le mot de passe temporaire généré
  } catch (error: any) {
    throw new Error(error.response?.data?.message || 'Impossible de réinitialiser le mot de passe');
  }
};

// -------------------- Reset password par l'Admin --------------------
