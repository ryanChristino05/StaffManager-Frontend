import axiosInstance from './axiosInstance';

export const getDashboardStats = async (token: string) => {
  const res = await axiosInstance.get('/admin/dashboard', {
    headers: {
      Authorization: `Bearer ${token}`,
    },
  });
  return res.data;
};
