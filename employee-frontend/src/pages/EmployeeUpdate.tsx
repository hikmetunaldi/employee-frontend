import { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { getEmployeeById, updateEmployee } from '../services/employeeService';
import { getAllDepartments } from '../services/departmentService';
import { getAllCompanies } from '../services/companyService';
import type { Employee } from '../types/Employee';

type Department = {
    id: number;
    name: string;
};

type Company = {
    id: number;
    name: string;
};

const EmployeeUpdate = () => {
    const { id } = useParams<{ id: string }>();
    const navigate = useNavigate();

    const [employee, setEmployee] = useState<Employee | null>(null);
    const [departments, setDepartments] = useState<Department[]>([]);
    const [companies, setCompanies] = useState<Company[]>([]);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState<string | null>(null);

    useEffect(() => {
        if (!id) return;
        setLoading(true);

        Promise.all([
            getEmployeeById(+id),
            getAllDepartments(),
            getAllCompanies()
        ])
            .then(([empData, deptData, compData]) => {
                setEmployee(empData);
                setDepartments(deptData);
                setCompanies(compData);
            })
            .catch(() => setError('Veriler yüklenemedi.'))
            .finally(() => setLoading(false));
    }, [id]);

    const handleChange = (
        e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>
    ) => {
        if (!employee) return;
        const { name, value } = e.target;
        setEmployee({
            ...employee,
            [name]:
                name === 'salary' || name === 'departmentId' || name === 'companyId'
                    ? Number(value)
                    : value,
        });
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        if (!employee) return;

        try {
            setLoading(true);

            const employeeRequest = {
                id: employee.id,
                firstName: employee.firstName,
                lastName: employee.lastName,
                identityNumber: employee.identityNumber,
                email: employee.email,
                phoneNumber: employee.phoneNumber,
                address: employee.address,
                salary: employee.salary,
                gender: employee.gender,
                position: employee.position,
                seniority: employee.seniority,
                departmentId: employee.departmentId,
                companyId: employee.companyId,
            };

            await updateEmployee(employeeRequest);
            alert('Personel başarıyla güncellendi.');
            navigate('/employees');
        } catch {
            setError('Güncelleme başarısız.');
        } finally {
            setLoading(false);
        }
    };

    if (loading) return <div>Yükleniyor...</div>;
    if (error) return <div className="text-red-600">{error}</div>;
    if (!employee) return null;

    return (
        <div className="p-6 max-w-5xl mx-auto">
            <h1 className="text-2xl font-bold mb-6 text-center">Personel Güncelle</h1>

            <form onSubmit={handleSubmit} className="grid grid-cols-2 gap-6">

                <div className="flex flex-col gap-4">
                    <div className="flex items-center">
                        <label className="w-32 text-right pr-4">İsim:</label>
                        <input
                            name="firstName"
                            value={employee.firstName}
                            onChange={handleChange}
                            placeholder="İsim"
                            className="p-2 border rounded w-full"
                            required
                        />
                    </div>

                    <div className="flex items-center">
                        <label className="w-32 text-right pr-4">Soyisim:</label>
                        <input
                            name="lastName"
                            value={employee.lastName}
                            onChange={handleChange}
                            placeholder="Soyisim"
                            className="p-2 border rounded w-full"
                            required
                        />
                    </div>

                    <div className="flex items-center">
                        <label className="w-32 text-right pr-4">Identity No:</label>
                        <input
                            name="identityNumber"
                            value={employee.identityNumber}
                            onChange={handleChange}
                            placeholder="Identity Number"
                            className="p-2 border rounded w-full"
                            required
                        />
                    </div>

                    <div className="flex items-center">
                        <label className="w-32 text-right pr-4">Email:</label>
                        <input
                            name="email"
                            value={employee.email}
                            onChange={handleChange}
                            placeholder="Email"
                            className="p-2 border rounded w-full"
                            required
                        />
                    </div>

                    <div className="flex items-center">
                        <label className="w-32 text-right pr-4">Telefon:</label>
                        <input
                            name="phoneNumber"
                            value={employee.phoneNumber}
                            onChange={handleChange}
                            placeholder="Phone Number"
                            className="p-2 border rounded w-full"
                            required
                        />
                    </div>


                </div>


                <div className="flex flex-col gap-4">
                    <div className="flex items-center">
                        <label className="w-32 text-right pr-4">Adres:</label>
                        <input
                            name="address"
                            value={employee.address}
                            onChange={handleChange}
                            placeholder="Address"
                            className="p-2 border rounded w-full"
                            required
                        />
                    </div>

                    <div className="flex items-center">
                        <label className="w-32 text-right pr-4">Maaş:</label>
                        <input
                            name="salary"
                            value={employee.salary}
                            onChange={handleChange}
                            placeholder="Salary"
                            className="p-2 border rounded w-full"
                            required
                        />
                    </div>

                    <div className="flex items-center">
                        <label className="w-32 text-right pr-4">Cinsiyet:</label>
                        <input
                            name="gender"
                            value={employee.gender}
                            onChange={handleChange}
                            placeholder="Gender"
                            className="p-2 border rounded w-full"
                            required
                        />
                    </div>

                    <div className="flex items-center">
                        <label className="w-32 text-right pr-4">Pozisyon:</label>
                        <input
                            name="position"
                            value={employee.position}
                            onChange={handleChange}
                            placeholder="Position"
                            className="p-2 border rounded w-full"
                            required
                        />
                    </div>

                    <div className="flex items-center">
                        <label className="w-32 text-right pr-4">Kıdem:</label>
                        <input
                            name="seniority"
                            value={employee.seniority}
                            onChange={handleChange}
                            placeholder="Seniority"
                            className="p-2 border rounded w-full"
                            required
                        />
                    </div>


                </div>


                <div className="col-span-2 flex justify-center mt-6">
                    <button
                        type="submit"
                        className="bg-blue-600 text-white py-2 px-6 rounded hover:bg-blue-700 transition"
                        disabled={loading}
                    >
                        Güncelle
                    </button>
                </div>
            </form>
        </div>
    );


};

export default EmployeeUpdate;
