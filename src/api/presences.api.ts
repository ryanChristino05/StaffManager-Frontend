import axiosInstance  from "./axiosInstance";
import { Presence } from "../types/presence.types";

/**
 * Admin : récupérer toutes les présences
 */
export const getAllPresences = async (): Promise<Presence[]> => {
  const res = await axiosInstance.get('/presences');
  return res.data;
};

/**
 * Admin : récupérer les présences du jour
 */
export const getPresencesToday = async (): Promise<Presence[]> => {
  const res = await axiosInstance.get('/presences/today');
  return res.data;
};

/**
 * Employé : check-in
 */
export const createPresence = async (): Promise<Presence> => {
  const res = await axiosInstance.post('/presences');
  return res.data;
};

/**
 * Alias pour check-in (utilisé dans les écrans)
 */
export const checkIn = async (): Promise<Presence> => {
  return createPresence();
};

/**
 * Employé : check-out
 */
export const checkOutPresence = async (id: number): Promise<Presence> => {
  const res = await axiosInstance.put(`/presences/${id}/checkout`);
  return res.data;
};

/**
 * Alias pour check-out (utilisé dans les écrans)
 */
export const checkOut = async (id: number): Promise<Presence> => {
  return checkOutPresence(id);
};

/**
 * Admin : supprimer une présence
 */
export const deletePresence = async (id: number): Promise<void> => {
  await axiosInstance.delete(`/presences/${id}`);
};

/**
 * Employé : obtenir la présence d'aujourd'hui
 */
export const getMyPresenceToday = async (): Promise<Presence | null> => {
  const res = await axiosInstance.get(`/presences/me/today`);
  return res.data;
};

/**
 * Employé : historique de mes présences
 */
export const getMyPresences = async (): Promise<Presence[]> => {
  const res = await axiosInstance.get('/presences/me');
  return res.data;
};

/**
 * Alias pour compatibilité - récupérer les présences d'un employé
 */
export const getEmployeePresences = async (employeeId: number): Promise<{ data: Presence[] }> => {
  const res = await getMyPresences();
  return { data: res };
};

/**
 * Export de l'objet pour compatibilité avec imports destructurés
 */
export const presencesApi = {
  getAllPresences,
  getPresencesToday,
  createPresence,
  checkIn,
  checkOutPresence,
  checkOut,
  deletePresence,
  getMyPresenceToday,
  getMyPresences,
  getEmployeePresences,
};
