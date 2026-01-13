// types/service.types.ts
import { Employee } from './employee.types';

export type Service = {
  id: number;
  nom: string;
  description: string;
  // employees? on ne l’utilise pas pour la liste
};

export type ServiceDto = {
  nom: string;
  description: string;
};
