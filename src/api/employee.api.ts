import axiosInstance from './axiosInstance';
import { Employee } from '../types/employee.types';

export const getEmployees = async (): Promise<Employee[]> => {
  const res = await axiosInstance.get('/employees');
  return res.data;
};

export const getEmployee = async (id: number): Promise<Employee> => {
  const res = await axiosInstance.get(`/employees/${id}`);
  return res.data;
};

export const createEmployee = async (employee: Partial<Employee>): Promise<Employee> => {
  const res = await axiosInstance.post('/employees', employee);
  return res.data;
};

export const updateEmployee = async (id: number, employee: Partial<Employee>): Promise<Employee> => {
  const res = await axiosInstance.put(`/employees/${id}`, employee);
  return res.data;
};

export const deleteEmployee = async (id: number): Promise<void> => {
  await axiosInstance.delete(`/employees/${id}`);
};
export const resetPasswordByAdminApi = async (userId: number): Promise<string> => {
  try {
    const res = await axiosInstance.post(`/auth/admin/reset-password/${userId}`);
    return res.data.tempPassword; // retourne le mot de passe temporaire généré
  } catch (error: any) {
    throw new Error(error.response?.data?.message || 'Impossible de réinitialiser le mot de passe');
  }
};
//create get employees by id  /*

//app.MapGet("/employees/{id:int}", [Authorize(Roles ="AdminRH")]async (int id, EmployeeService service) =>
// {
//     var employee = await service.GetByIdAsync(id);
//     return employee is null ? Results.NotFound("Employee not found") : Results.Ok(employee);
// });
export const getEmployeeById = async (id: number): Promise<Employee> => {
  const res = await axiosInstance.get(`/employees/${id}`);
  return res.data;
}