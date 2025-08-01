
import React, { useEffect, useState } from 'react';
import type { EmployeeRequest } from '../types/EmployeeRequest';
import type { Department } from '../types/Department';
import type { Company } from '../types/Company';
import { addEmployee } from '../services/employeeService';
import { getAllDepartments } from '../services/departmentService';
import { getAllCompanies } from '../services/companyService';
import { useNavigate } from 'react-router-dom';

const initialState: EmployeeRequest = {
    firstName: '',
    lastName: '',
    identityNumber: '',
    email: '',
    phoneNumber: '',
    address: '',
    salary: 0,
    gender: '',
    position: '',
    seniority: '',
    departmentId: 0,
    companyId: 0,
};

const EmployeeForm = () => {
    const [employee, setEmployee] = useState<EmployeeRequest>(initialState);
    const [allDepartments, setAllDepartments] = useState<Department[]>([]);
    const [companies, setCompanies] = useState<Company[]>([]);
    const [filteredDepartments, setFilteredDepartments] = useState<Department[]>([]);
    const navigate = useNavigate();

    useEffect(() => {
        const fetchData = async () => {
            try {
                const departmentsData = await getAllDepartments();
                const companiesData = await getAllCompanies();
                setAllDepartments(departmentsData);
                setCompanies(companiesData);
            } catch (error) {
                console.error('Departman/şirket bilgileri alınamadı:', error);
            }
        };
        fetchData();
    }, []);

    useEffect(() => {
        if (employee.companyId > 0) {
            const selectedCompany = companies.find(comp => comp.id === employee.companyId);
            if (selectedCompany) {
                const companyDepartments = allDepartments.filter(dept =>
                    dept.companyName === selectedCompany.name
                );
                setFilteredDepartments(companyDepartments);
            }
        } else {
            setFilteredDepartments([]);
        }
        setEmployee(prev => ({ ...prev, departmentId: 0 }));
    }, [employee.companyId, companies, allDepartments]);

    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
        const { name, value } = e.target;
        setEmployee(prev => ({
            ...prev,
            [name]: name.endsWith('Id') ? Number(value) : value,
        }));
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();

        if (
            !employee.firstName ||
            !employee.lastName ||
            !employee.identityNumber ||
            !employee.email ||
            !employee.phoneNumber ||
            !employee.gender ||
            !employee.position ||
            !employee.seniority ||
            employee.departmentId === 0 ||
            employee.companyId === 0
        ) {
            alert('Lütfen tüm alanları doldurun.');
            return;
        }

        try {
            await addEmployee(employee);
            alert('Personel başarıyla eklendi.');
            setEmployee(initialState);
            setFilteredDepartments([]);
        } catch (error) {
            console.error('Ekleme hatası:', error);
            alert('Personel eklenemedi. Sunucu hatası!');
        }
    };

    return (
        <form onSubmit={handleSubmit}>
            <h2 style={{ textAlign: 'center', marginTop: '1rem' }}>Personel Ekle</h2>

            <div
                style={{
                    display: 'grid',
                    gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))',
                    gap: '1rem',
                    padding: '1rem'
                }}
            >
                {[
                    { label: "Ad", name: "firstName", type: "text", value: employee.firstName },
                    { label: "Soyad", name: "lastName", type: "text", value: employee.lastName },
                    { label: "TC Kimlik No", name: "identityNumber", type: "text", value: employee.identityNumber },
                    { label: "E-posta", name: "email", type: "email", value: employee.email },
                    { label: "Telefon", name: "phoneNumber", type: "text", value: employee.phoneNumber },
                    { label: "Adres", name: "address", type: "text", value: employee.address },
                    { label: "Maaş", name: "salary", type: "number", value: employee.salary },
                    { label: "Cinsiyet", name: "gender", type: "text", value: employee.gender },
                    { label: "Pozisyon", name: "position", type: "text", value: employee.position }
                ].map((field) => (
                    <div
                        key={field.name}
                        style={{
                            backgroundColor: '#f5f5f5',
                            borderRadius: '12px',
                            padding: '1rem',
                            boxShadow: '0 2px 5px rgba(0, 0, 0, 0.1)',
                            display: 'flex',
                            flexDirection: 'column'
                        }}
                    >
                        <label style={{ fontWeight: 'bold', marginBottom: '0.5rem' }}>
                            {field.label}
                        </label>
                        <input
                            type={field.type}
                            name={field.name}
                            placeholder={field.label}
                            value={field.value}
                            onChange={handleChange}
                            style={{
                                padding: '0.5rem',
                                borderRadius: '6px',
                                border: '1px solid #ccc'
                            }}
                        />
                    </div>
                ))}

                {/* Kıdem */}
                <div
                    style={{
                        backgroundColor: '#f5f5f5',
                        borderRadius: '12px',
                        padding: '1rem',
                        boxShadow: '0 2px 5px rgba(0, 0, 0, 0.1)',
                        display: 'flex',
                        flexDirection: 'column'
                    }}
                >
                    <label style={{ fontWeight: 'bold', marginBottom: '0.5rem' }}>Kıdem</label>
                    <select
                        name="seniority"
                        value={employee.seniority}
                        onChange={handleChange}
                        style={{
                            padding: '0.5rem',
                            borderRadius: '6px',
                            border: '1px solid #ccc'
                        }}
                    >
                        <option value="">Kıdem seçiniz</option>
                        <option value="JUNIOR">Junior</option>
                        <option value="MID">Mid</option>
                        <option value="SENIOR">Senior</option>
                        <option value="LEAD">Lead</option>
                        <option value="MANAGER">Manager</option>
                    </select>
                </div>

                {/* Şirket - ÖNCE ŞİRKET SEÇİLMELİ */}
                <div
                    style={{
                        backgroundColor: '#f5f5f5',
                        borderRadius: '12px',
                        padding: '1rem',
                        boxShadow: '0 2px 5px rgba(0, 0, 0, 0.1)',
                        display: 'flex',
                        flexDirection: 'column'
                    }}
                >
                    <label style={{ fontWeight: 'bold', marginBottom: '0.5rem' }}>Şirket</label>
                    <select
                        name="companyId"
                        value={employee.companyId}
                        onChange={handleChange}
                        style={{
                            padding: '0.5rem',
                            borderRadius: '6px',
                            border: '1px solid #ccc'
                        }}
                    >
                        <option value={0}>Şirket seçiniz</option>
                        {companies.map((comp) => (
                            <option key={comp.id} value={comp.id}>
                                {comp.name}
                            </option>
                        ))}
                    </select>
                </div>

                {/* Departman - Şirket seçildikten sonra aktif olur */}
                <div
                    style={{
                        backgroundColor: employee.companyId > 0 ? '#f5f5f5' : '#f0f0f0',
                        borderRadius: '12px',
                        padding: '1rem',
                        boxShadow: '0 2px 5px rgba(0, 0, 0, 0.1)',
                        display: 'flex',
                        flexDirection: 'column',
                        opacity: employee.companyId > 0 ? 1 : 0.6
                    }}
                >
                    <label style={{ fontWeight: 'bold', marginBottom: '0.5rem' }}>
                        Departman {employee.companyId === 0 && '(Önce şirket seçin)'}
                    </label>
                    <select
                        name="departmentId"
                        value={employee.departmentId}
                        onChange={handleChange}
                        disabled={employee.companyId === 0}
                        style={{
                            padding: '0.5rem',
                            borderRadius: '6px',
                            border: '1px solid #ccc',
                            backgroundColor: employee.companyId === 0 ? '#e0e0e0' : 'white',
                            cursor: employee.companyId === 0 ? 'not-allowed' : 'pointer'
                        }}
                    >
                        <option value={0}>
                            {employee.companyId === 0 ? 'Önce şirket seçin' : 'Departman seçiniz'}
                        </option>
                        {filteredDepartments.map((dept) => (
                            <option key={dept.id} value={dept.id}>
                                {dept.name}
                            </option>
                        ))}
                    </select>
                    {employee.companyId > 0 && filteredDepartments.length > 0 && (
                        <small style={{ color: '#666', marginTop: '0.25rem' }}>
                            {filteredDepartments.length} departman mevcut
                        </small>
                    )}
                </div>
            </div>

            {/* Butonlar */}
            <div style={{
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
                marginTop: '1rem',
                padding: '0 1rem'
            }}>
                <button
                    type="button"
                    onClick={() => navigate('/employees')}
                    style={{
                        padding: '0.75rem 1.5rem',
                        backgroundColor: '#333',
                        color: '#fff',
                        border: 'none',
                        borderRadius: '8px',
                        fontWeight: 'bold',
                        cursor: 'pointer'
                    }}
                >
                    Geri Dön
                </button>

                <button
                    type="submit"
                    onClick={() => navigate('/employees')}
                    style={{
                        padding: '0.75rem 2rem',
                        backgroundColor: '#1E88E5',
                        color: 'white',
                        fontWeight: 'bold',
                        border: 'none',
                        borderRadius: '10px',
                        cursor: 'pointer',
                        fontSize: '1rem',
                        boxShadow: '0 2px 10px rgba(0,0,0,0.2)'
                    }}
                >
                    Ekle
                </button>
            </div>
        </form>
    );
};

export default EmployeeForm;


