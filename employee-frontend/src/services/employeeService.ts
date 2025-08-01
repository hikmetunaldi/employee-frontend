import axios from './axiosConfig';
import type { Employee } from '../types/Employee';
import type { EmployeeRequest } from '../types/EmployeeRequest';
import type { UpdateEmployeeRequest } from '../types/UpdateEmployeeRequest';

const API_BASE_URL = '/employees';

export const getAllEmployees = async (): Promise<Employee[]> => {
    const response = await axios.get('/employees');
    console.log('Gelen veri:', response.data);
    return response.data;
};

export const updateEmployee = async (employee: UpdateEmployeeRequest): Promise<void> => {
    await axios.put(API_BASE_URL, employee);
};

export const getEmployeeById = async (id: number): Promise<Employee> => {
    const response = await axios.get<Employee>(`${API_BASE_URL}/${id}`);
    return response.data;
};;

export const findByFirstNameAndLastName = async (firstName: string, lastName: string): Promise<Employee[]> => {
    const response = await axios.get(`/employees/by-firstName-lastName`, {
        params: { firstName, lastName }
    });
    return response.data;
};

export const addEmployee = async (employee: EmployeeRequest): Promise<void> => {
    await axios.post('/employees', employee);
};

export const deleteEmployee = async (id: number): Promise<void> => {
    await axios.delete(`/employees/${id}`);
};

export const findByIdentityNumber = async (identityNumber: string): Promise<Employee[]> => {
    const response = await axios.get('/employees/find/by-identity/{identityNumber}', {
        params: { identityNumber }
    });
    return [response.data];
};



