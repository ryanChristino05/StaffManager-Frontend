// types/auth.types.ts
import { Employee } from './employee.types';

// Les rôles possibles, comme dans ton backend
export type UserRole = 'AdminRH' | 'Employe';

// Représente un utilisateur (User)
export type User = {
  id: number;
  email: string;
  passwordHash: string; // mot de passe hashé
  role: UserRole;
  employeeId?: number; // optionnel, si user lié à un employé
  employee?: Employee; // optionnel, même logique
  mustChangePassword: boolean;
};

// Requête envoyée au backend pour login
export type LoginRequest = {
  email: string;
  password: string;
};

// Réponse reçue du backend après login
export type LoginResponse = {
  token: string;
};

// Contenu du token JWT décodé
export type JwtPayload = {
  email: string;
  role: UserRole;
  employeeId?: number;
  mustChangePassword: boolean;
};
