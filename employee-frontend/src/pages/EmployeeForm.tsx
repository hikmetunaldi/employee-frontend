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
        <div style={{
            maxWidth: '1200px',
            margin: '0 auto',
            padding: '2rem',
            fontFamily: 'ui-sans-serif, system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, "Helvetica Neue", Arial, "Noto Sans", sans-serif, "Apple Color Emoji", "Segoe UI Emoji", "Segoe UI Symbol", "Noto Color Emoji"'
        }}>
            <form onSubmit={handleSubmit}>
                <h2 className="text-2xl font-bold mb-6 text-center text-gray-800" style={{
                    textAlign: 'center',
                    marginBottom: '2rem',
                    color: '#333',
                    fontSize: '2rem'
                }}>
                    Personel Ekle
                </h2>

                <div style={{
                    display: 'grid',
                    gridTemplateColumns: 'repeat(4, 1fr)',
                    gap: '1.5rem',
                    marginBottom: '2rem'
                }}>
                    {/* İlk 4 alan */}
                    <div>
                        <label style={{ display: 'block', fontWeight: 'bold', marginBottom: '0.5rem', color: '#333' }}>
                            Ad
                        </label>
                        <input
                            type="text"
                            name="firstName"
                            placeholder="Ad"
                            value={employee.firstName}
                            onChange={handleChange}
                            style={{
                                width: '100%',
                                padding: '0.75rem',
                                border: '2px solid #e1e5e9',
                                borderRadius: '8px',
                                fontSize: '1rem',
                                boxSizing: 'border-box'
                            }}
                        />
                    </div>

                    <div>
                        <label style={{ display: 'block', fontWeight: 'bold', marginBottom: '0.5rem', color: '#333' }}>
                            Soyad
                        </label>
                        <input
                            type="text"
                            name="lastName"
                            placeholder="Soyad"
                            value={employee.lastName}
                            onChange={handleChange}
                            style={{
                                width: '100%',
                                padding: '0.75rem',
                                border: '2px solid #e1e5e9',
                                borderRadius: '8px',
                                fontSize: '1rem',
                                boxSizing: 'border-box'
                            }}
                        />
                    </div>

                    <div>
                        <label style={{ display: 'block', fontWeight: 'bold', marginBottom: '0.5rem', color: '#333' }}>
                            TC Kimlik No
                        </label>
                        <input
                            type="text"
                            name="identityNumber"
                            placeholder="TC Kimlik No"
                            value={employee.identityNumber}
                            onChange={handleChange}
                            style={{
                                width: '100%',
                                padding: '0.75rem',
                                border: '2px solid #e1e5e9',
                                borderRadius: '8px',
                                fontSize: '1rem',
                                boxSizing: 'border-box'
                            }}
                        />
                    </div>

                    <div>
                        <label style={{ display: 'block', fontWeight: 'bold', marginBottom: '0.5rem', color: '#333' }}>
                            E-posta
                        </label>
                        <input
                            type="email"
                            name="email"
                            placeholder="E-posta"
                            value={employee.email}
                            onChange={handleChange}
                            style={{
                                width: '100%',
                                padding: '0.75rem',
                                border: '2px solid #e1e5e9',
                                borderRadius: '8px',
                                fontSize: '1rem',
                                boxSizing: 'border-box'
                            }}
                        />
                    </div>

                    {/* İkinci 4 alan */}
                    <div>
                        <label style={{ display: 'block', fontWeight: 'bold', marginBottom: '0.5rem', color: '#333' }}>
                            Telefon
                        </label>
                        <input
                            type="text"
                            name="phoneNumber"
                            placeholder="Telefon"
                            value={employee.phoneNumber}
                            onChange={handleChange}
                            style={{
                                width: '100%',
                                padding: '0.75rem',
                                border: '2px solid #e1e5e9',
                                borderRadius: '8px',
                                fontSize: '1rem',
                                boxSizing: 'border-box'
                            }}
                        />
                    </div>

                    <div>
                        <label style={{ display: 'block', fontWeight: 'bold', marginBottom: '0.5rem', color: '#333' }}>
                            Adres
                        </label>
                        <input
                            type="text"
                            name="address"
                            placeholder="Adres"
                            value={employee.address}
                            onChange={handleChange}
                            style={{
                                width: '100%',
                                padding: '0.75rem',
                                border: '2px solid #e1e5e9',
                                borderRadius: '8px',
                                fontSize: '1rem',
                                boxSizing: 'border-box'
                            }}
                        />
                    </div>

                    <div>
                        <label style={{ display: 'block', fontWeight: 'bold', marginBottom: '0.5rem', color: '#333' }}>
                            Maaş
                        </label>
                        <input
                            type="number"
                            name="salary"
                            placeholder="Maaş"
                            value={employee.salary}
                            onChange={handleChange}
                            style={{
                                width: '100%',
                                padding: '0.75rem',
                                border: '2px solid #e1e5e9',
                                borderRadius: '8px',
                                fontSize: '1rem',
                                boxSizing: 'border-box'
                            }}
                        />
                    </div>

                    <div>
                        <label style={{ display: 'block', fontWeight: 'bold', marginBottom: '0.5rem', color: '#333' }}>
                            Pozisyon
                        </label>
                        <input
                            type="text"
                            name="position"
                            placeholder="Pozisyon"
                            value={employee.position}
                            onChange={handleChange}
                            style={{
                                width: '100%',
                                padding: '0.75rem',
                                border: '2px solid #e1e5e9',
                                borderRadius: '8px',
                                fontSize: '1rem',
                                boxSizing: 'border-box'
                            }}
                        />
                    </div>

                    {/* Üçüncü 4 alan */}
                    <div>
                        <label style={{ display: 'block', fontWeight: 'bold', marginBottom: '0.5rem', color: '#333' }}>
                            Cinsiyet
                        </label>
                        <select
                            name="gender"
                            value={employee.gender}
                            onChange={handleChange}
                            style={{
                                width: '100%',
                                padding: '0.75rem',
                                border: '2px solid #e1e5e9',
                                borderRadius: '8px',
                                fontSize: '1rem',
                                boxSizing: 'border-box'
                            }}
                        >
                            <option value="">Cinsiyet Seçiniz</option>
                            <option value="ERKEK">ERKEK</option>
                            <option value="KADIN">KADIN</option>
                        </select>
                    </div>

                    <div>
                        <label style={{ display: 'block', fontWeight: 'bold', marginBottom: '0.5rem', color: '#333' }}>
                            Kıdem
                        </label>
                        <select
                            name="seniority"
                            value={employee.seniority}
                            onChange={handleChange}
                            style={{
                                width: '100%',
                                padding: '0.75rem',
                                border: '2px solid #e1e5e9',
                                borderRadius: '8px',
                                fontSize: '1rem',
                                boxSizing: 'border-box'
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

                    <div>
                        <label style={{ display: 'block', fontWeight: 'bold', marginBottom: '0.5rem', color: '#333' }}>
                            Şirket
                        </label>
                        <select
                            name="companyId"
                            value={employee.companyId}
                            onChange={handleChange}
                            style={{
                                width: '100%',
                                padding: '0.75rem',
                                border: '2px solid #e1e5e9',
                                borderRadius: '8px',
                                fontSize: '1rem',
                                boxSizing: 'border-box'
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

                    <div>
                        <label style={{ display: 'block', fontWeight: 'bold', marginBottom: '0.5rem', color: '#333' }}>
                            Departman
                        </label>
                        <select
                            name="departmentId"
                            value={employee.departmentId}
                            onChange={handleChange}
                            disabled={employee.companyId === 0}
                            style={{
                                width: '100%',
                                padding: '0.75rem',
                                border: '2px solid #e1e5e9',
                                borderRadius: '8px',
                                fontSize: '1rem',
                                boxSizing: 'border-box',
                                backgroundColor: employee.companyId === 0 ? '#f5f5f5' : 'white',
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
                            <small style={{ color: '#666', marginTop: '0.25rem', display: 'block' }}>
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
                    marginTop: '2rem'
                }}>
                    <button
                        type="button"
                        onClick={() => navigate('/employees')}
                        style={{
                            padding: '0.75rem 2rem',
                            backgroundColor: '#6c757d',
                            color: 'white',
                            border: 'none',
                            borderRadius: '8px',
                            fontSize: '1rem',
                            fontWeight: 'bold',
                            cursor: 'pointer',
                            transition: 'background-color 0.3s'
                        }}
                        onMouseOver={(e) => (e.target as HTMLButtonElement).style.backgroundColor = '#5a6268'}
                        onMouseOut={(e) => (e.target as HTMLButtonElement).style.backgroundColor = '#6c757d'}
                    >
                        Geri Dön
                    </button>

                    <button
                        type="submit"
                        style={{
                            padding: '0.75rem 2rem',
                            backgroundColor: '#007bff',
                            color: 'white',
                            border: 'none',
                            borderRadius: '8px',
                            fontSize: '1rem',
                            fontWeight: 'bold',
                            cursor: 'pointer',
                            transition: 'background-color 0.3s'
                        }}
                        onMouseOver={(e) => (e.target as HTMLButtonElement).style.backgroundColor = '#0056b3'}
                        onMouseOut={(e) => (e.target as HTMLButtonElement).style.backgroundColor = '#007bff'}
                    >
                        Ekle
                    </button>
                </div>
            </form>
        </div>
    );
};

export default EmployeeForm;