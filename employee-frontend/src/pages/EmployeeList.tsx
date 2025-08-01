import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { getAllEmployees, deleteEmployee, findByIdentityNumber, findByFirstNameAndLastName } from '../services/employeeService';
import { useAuth } from '../context/AuthContext';
import type { Employee } from '../types/Employee';

const EmployeeList = () => {
    const { isAuthenticated, logout } = useAuth();
    const navigate = useNavigate();
    const [employees, setEmployees] = useState<Employee[]>([]);
    const [searchFirstName, setSearchFirstName] = useState('');
    const [searchLastName, setSearchLastName] = useState('');
    const [searchIdentityNumber, setSearchIdentityNumber] = useState('');
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState<string | null>(null);

    useEffect(() => {
        if (!isAuthenticated) {
            window.location.href = '/login';
            return;
        }
    }, [isAuthenticated]);

    const fetchEmployees = async () => {
        setLoading(true);
        setError(null);
        try {
            const data = await getAllEmployees();
            setEmployees(data);
        } catch (error: any) {
            console.error('Personeller alınamadı:', error);
            if (error.response?.status === 401) {
                logout();
            } else {
                setError('Personeller yüklenirken bir hata oluştu.');
            }
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        if (isAuthenticated) {
            fetchEmployees();
        }
    }, [isAuthenticated]);

    const handleDelete = async (id: number) => {
        const confirmDelete = confirm('Bu personeli silmek istediğinize emin misiniz?');
        if (!confirmDelete) return;

        try {
            await deleteEmployee(id);
            setEmployees(prev => prev.filter(emp => emp.id !== id));
            alert('Personel silindi.');
        } catch (error: any) {
            console.error('Silme hatası:', error);
            if (error.response?.status === 401) {
                logout();
            } else {
                alert('Silme işlemi başarısız.');
            }
        }
    };

    //Güncelleme butonu için handler
    const handleEdit = (employee: Employee) => {
        navigate(`/employee/update/${employee.id}`);
    };

    // Kimlik numarası ile arama
    const searchByIdentityNumber = async () => {
        if (!searchIdentityNumber) {
            alert('Lütfen TC Kimlik Numarası giriniz.');
            return;
        }

        setLoading(true);
        setError(null);
        try {
            const data = await findByIdentityNumber(searchIdentityNumber);
            setEmployees(data);
        } catch (error: any) {
            console.error('Kimlik numarası ile arama hatası:', error);
            if (error.response?.status === 401) {
                logout();
            } else {
                setError('Arama sırasında bir hata oluştu.');
            }
        } finally {
            setLoading(false);
        }
    };

    // İsim ve soyisimle arama
    const searchByName = async () => {
        if (!searchFirstName && !searchLastName) {
            alert('Lütfen isim veya soyisim giriniz.');
            return;
        }

        setLoading(true);
        setError(null);
        try {
            const data = await findByFirstNameAndLastName(searchFirstName, searchLastName);
            setEmployees(data);
        } catch (error: any) {
            console.error('İsim ve soyisim ile arama hatası:', error);
            if (error.response?.status === 401) {
                logout();
            } else {
                setError('Arama sırasında bir hata oluştu.');
            }
        } finally {
            setLoading(false);
        }
    };

    const clearSearch = () => {
        setSearchFirstName('');
        setSearchLastName('');
        setSearchIdentityNumber('');
        setError(null);
        fetchEmployees();
    };

    if (!isAuthenticated) {
        return <div>Yetkilendirme kontrol ediliyor...</div>;
    }

    return (
        <div className="p-6">
            <h1 className="text-2xl font-bold mb-4">Personel Listesi</h1>

            {error && (
                <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded mb-4">
                    {error}
                </div>
            )}

            <div className="mb-4 flex items-end justify-between gap-4">
                <div className="flex items-end gap-4">
                    <input
                        type="text"
                        placeholder="İsim"
                        value={searchFirstName}
                        onChange={e => setSearchFirstName(e.target.value)}
                        className="p-2 border rounded"
                        disabled={loading}
                    />
                    <input
                        type="text"
                        placeholder="Soyisim"
                        value={searchLastName}
                        onChange={e => setSearchLastName(e.target.value)}
                        className="p-2 border rounded"
                        disabled={loading}
                    />
                    <button
                        onClick={searchByName}
                        className="bg-blue-600 text-white py-2 px-4 rounded disabled:bg-gray-400"
                        disabled={loading}
                    >
                        {loading ? 'Arıyor...' : 'İsimle Ara'}
                    </button>

                    <input
                        type="text"
                        placeholder="TC Kimlik No"
                        value={searchIdentityNumber}
                        onChange={e => setSearchIdentityNumber(e.target.value)}
                        className="p-2 border rounded"
                        disabled={loading}
                    />
                    <button
                        onClick={searchByIdentityNumber}
                        className="bg-green-600 text-white py-2 px-4 rounded disabled:bg-gray-400"
                        disabled={loading}
                    >
                        {loading ? 'Arıyor...' : 'Kimlik No ile Ara'}
                    </button>
                </div>

                <div>
                    <button
                        onClick={clearSearch}
                        className="bg-gray-600 text-white py-2 px-4 rounded disabled:bg-gray-300"
                        disabled={loading}
                    >
                        Aramayı Temizle
                    </button>
                </div>
            </div>

            {loading && <div className="text-center py-4">Yükleniyor...</div>}

            <table className="w-full border">
                <thead>
                    <tr className="bg-gray-200">
                        <th className="p-2">Id</th>
                        <th className="p-2">Ad</th>
                        <th className="p-2">Soyad</th>
                        <th className="p-2">Email</th>
                        <th className="p-2">Departman</th>
                        <th className="p-2">Şirket</th>
                        <th className="p-2">Tckn</th>
                        <th className="p-2">Pozisyon</th>
                        <th className="p-2">Kıdem</th>
                        <th className="p-2">Adres</th>
                        <th className="p-2">Maaş</th>
                        <th className="p-2">Cinsiyet</th>
                        <th className="p-2">Telefon Numarası</th>
                        <th className="p-2">İşlemler</th>
                    </tr>
                </thead>
                <tbody>
                    {employees.length > 0 ? (
                        employees.map(emp => (
                            <tr key={emp.id} className="border-t">
                                <td className="p-2">{emp.id}</td>
                                <td className="p-2">{emp.firstName}</td>
                                <td className="p-2">{emp.lastName}</td>
                                <td className="p-2">{emp.email}</td>
                                <td className="p-2">{emp.departmentName}</td>
                                <td className="p-2">{emp.companyName}</td>
                                <td className="p-2">{emp.identityNumber}</td>
                                <td className="p-2">{emp.position}</td>
                                <td className="p-2">{emp.seniority}</td>
                                <td className="p-2">{emp.address}</td>
                                <td className="p-2">{emp.salary}</td>
                                <td className="p-2">{emp.gender}</td>
                                <td className="p-2">{emp.phoneNumber}</td>
                                <td className="p-2 flex gap-4">
                                    <button
                                        onClick={() => handleDelete(emp.id)}
                                        className="flex-1 py-2 px-4 bg-blue-600 hover:bg-blue-700 text-white rounded-md"
                                        disabled={loading}
                                    >
                                        Sil
                                    </button>

                                    <button
                                        onClick={() => handleEdit(emp)}
                                        className="flex-1 py-2 px-4 bg-gray-600 hover:bg-gray-700 text-white rounded-md"
                                        disabled={loading}
                                    >
                                        Güncelle
                                    </button>
                                </td>

                            </tr>
                        ))
                    ) : (
                        <tr>
                            <td colSpan={13} className="text-center p-4">
                                {loading ? 'Yükleniyor...' : 'Personel bulunamadı.'}
                            </td>
                        </tr>
                    )}
                </tbody>
            </table>
        </div>
    );
};

export default EmployeeList;
