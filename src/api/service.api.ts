// src/api/service.api.ts
import axiosInstance from './axiosInstance';
import { Service } from '../types/service.types';

export const getAllServices = async (): Promise<Service[]> => {
  const res = await axiosInstance.get('/services');
  return res.data;
};

export const getService = async (id: number): Promise<Service> => {
  const res = await axiosInstance.get(`/services/${id}`);
  return res.data;
};

export const createService = async (data: Partial<Service>): Promise<Service> => {
  const res = await axiosInstance.post('/services', data);
  return res.data;
};

export const updateService = async (id: number, data: Partial<Service>): Promise<Service> => {
  const res = await axiosInstance.put(`/services/${id}`, data);
  return res.data;
};

export const deleteService = async (id: number): Promise<void> => {
  await axiosInstance.delete(`/services/${id}`);
};
