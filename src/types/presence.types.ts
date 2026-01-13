// types/presence.types.ts
import { Employee } from './employee.types';

export type PresenceToday = {
  id: number;
  date: string;          // stocké en ISO string
  heureArrivee?: string; // optionnel, HH:mm ou ISO string
  heureDepart?: string;  // optionnel, HH:mm ou ISO string
  employeeId?: number;   // optionnel pour éviter de charger tout l'employé
  nom:string;
  prenom:string;
  poste:string
};
