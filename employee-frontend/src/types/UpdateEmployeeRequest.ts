export interface UpdateEmployeeRequest {
    id: number;
    firstName: string;
    lastName: string;
    identityNumber: string;
    email: string;
    phoneNumber: string;
    address: string;
    salary: number;
    gender: string;
    position: string;
    seniority: string;
    departmentId: number | null;
    companyId: number | null;
}