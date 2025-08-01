import axiosInstance from './axiosConfig';
import type { Department } from '../types/Department';

export const getAllDepartments = async (): Promise<Department[]> => {
    const response = await axiosInstance.get('/departments');
    return response.data;
};
