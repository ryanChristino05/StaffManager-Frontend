// types/employee.types.ts
import { Service } from './service.types';
import { Presence } from './presence.types';
import { UserRole } from './auth.types';

export type Employee = {
  id: number;
  nom: string;
  prenom: string;
  poste: string;
  email: string;
  telephone: string;
  serviceId: number;
  serviceNom: string; // ✅ AJOUT
  role: UserRole;
};

