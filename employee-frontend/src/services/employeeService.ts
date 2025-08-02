
import axios from './axiosConfig';
import type { Employee } from '../types/Employee';
import type { EmployeeRequest } from '../types/EmployeeRequest';
import type { UpdateEmployeeRequest } from '../types/UpdateEmployeeRequest';
import type { Company } from '../types/Company';
import type { Department } from '../types/Department';

const API_BASE_URL = '/employees';

export const getAllEmployees = async (): Promise<Employee[]> => {
    const response = await axios.get(`${API_BASE_URL}`);
    console.log('Gelen veri:', response.data);
    return response.data;
};

export const updateEmployee = async (employee: UpdateEmployeeRequest): Promise<void> => {
    await axios.put(`${API_BASE_URL}`, employee);
};

export const deleteEmployee = async (id: number): Promise<void> => {
    await axios.delete(`${API_BASE_URL}/${id}`);
};

export const addEmployee = async (employee: EmployeeRequest): Promise<void> => {
    await axios.post(`${API_BASE_URL}`, employee);
};

export const getEmployeeById = async (id: number): Promise<Employee> => {
    const response = await axios.get<Employee>(`${API_BASE_URL}/${id}`);
    return response.data;
};

export const findByFirstNameAndLastName = async (firstName: string, lastName: string): Promise<Employee[]> => {
    const response = await axios.get(`${API_BASE_URL}/by-firstName-lastName`, {
        params: { firstName, lastName }
    });
    return response.data;
};

export const findByIdentityNumber = async (identityNumber: string): Promise<Employee[]> => {
    const response = await axios.get(`${API_BASE_URL}/find/by-identity/${identityNumber}`);
    return response.data;
};

export const findByFirstName = async (firstName: string): Promise<Employee[]> => {
    const response = await axios.get(`${API_BASE_URL}/by-firstName`, {
        params: { firstName }
    });
    return response.data;
};

export const findByLastName = async (lastName: string): Promise<Employee[]> => {
    const response = await axios.get(`${API_BASE_URL}/by-lastName`, {
        params: { lastName }
    });
    return response.data;
};

export const findByDepartmentId = async (departmentId: number): Promise<Employee[]> => {
    const response = await axios.get(`${API_BASE_URL}/find/by-department/${departmentId}`);
    return response.data;
};

export const findByCompanyId = async (companyId: number): Promise<Employee[]> => {
    const response = await axios.get(`${API_BASE_URL}/find/by-company/${companyId}`);
    return response.data;
};

export const findEmployeesByCompanyAndDepartment = async (companyId: number, departmentId: number): Promise<Employee[]> => {
    const response = await axios.get(`${API_BASE_URL}/by-company/${companyId}/department/${departmentId}`);
    return response.data;
};

export const getAllCompanies = async (): Promise<Company[]> => {
    const response = await axios.get('/companies');
    return response.data;
};

export const getAllDepartments = async (): Promise<Department[]> => {
    const response = await axios.get('/departments');
    return response.data;
};