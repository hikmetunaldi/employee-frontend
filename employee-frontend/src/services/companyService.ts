import axiosInstance from './axiosConfig';
import type { Company } from '../types/Company';

export const getAllCompanies = async (): Promise<Company[]> => {
    const response = await axiosInstance.get('/companies');
    return response.data;
};
