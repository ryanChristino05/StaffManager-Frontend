import { getDashboardStats } from '../api/admin.api';
import { getToken } from './auth.service';

export const fetchDashboardStats = async () => {
  const token = await getToken();
  if (!token) throw new Error('Utilisateur non connecté');
  return await getDashboardStats(token);
};
