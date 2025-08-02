
// import React, { useEffect, useState } from 'react';
// import { useNavigate } from 'react-router-dom';
// import {
//     getAllEmployees,
//     deleteEmployee,
//     findByIdentityNumber,
//     findByFirstNameAndLastName,
//     findByFirstName,
//     findByLastName,
//     findByDepartmentId,
//     findByCompanyId,
//     findEmployeesByCompanyAndDepartment,
//     getAllCompanies,
//     getAllDepartments
// } from '../services/employeeService';
// import { useAuth } from '../context/AuthContext';
// import type { Employee } from '../types/Employee';
// import type { Company } from '../types/Company';
// import type { Department } from '../types/Department';

// const EmployeeList: React.FC = () => {
//     const { isAuthenticated, logout } = useAuth();
//     const navigate = useNavigate();
//     const [employees, setEmployees] = useState<Employee[]>([]);
//     const [loading, setLoading] = useState(false);
//     const [error, setError] = useState<string | null>(null);

//     // Filtre state'leri
//     const [showFilterMenu, setShowFilterMenu] = useState(false);
//     const [activeFilter, setActiveFilter] = useState<string | null>(null);
//     const [filterValue, setFilterValue] = useState('');
//     const [secondFilterValue, setSecondFilterValue] = useState('');

//     // Company ve Department listeleri
//     const [companies, setCompanies] = useState<Company[]>([]);
//     const [departments, setDepartments] = useState<Department[]>([]);
//     const [filteredDepartments, setFilteredDepartments] = useState<Department[]>([]);

//     useEffect(() => {
//         if (!isAuthenticated) {
//             window.location.href = '/login';
//             return;
//         }
//     }, [isAuthenticated]);

//     const fetchEmployees = async () => {
//         setLoading(true);
//         setError(null);
//         try {
//             const data = await getAllEmployees();
//             setEmployees(data);
//         } catch (error: any) {
//             console.error('Personeller alınamadı:', error);
//             if (error.response?.status === 401) {
//                 logout();
//             } else {
//                 setError('Personeller yüklenirken bir hata oluştu.');
//             }
//         } finally {
//             setLoading(false);
//         }
//     };

//     // Company ve Department listelerini backend'den çek
//     const fetchCompaniesAndDepartments = async () => {
//         try {
//             const [companiesData, departmentsData] = await Promise.all([
//                 getAllCompanies(),
//                 getAllDepartments()
//             ]);

//             setCompanies(companiesData);
//             setDepartments(departmentsData);
//             setFilteredDepartments(departmentsData);

//         } catch (error) {
//             console.error('Company/Department listesi alınamadı:', error);
//             setError('Şirket ve departman listesi yüklenirken hata oluştu.');
//         }
//     };

//     useEffect(() => {
//         if (isAuthenticated) {
//             fetchEmployees();
//             fetchCompaniesAndDepartments();
//         }
//     }, [isAuthenticated]);

//     // Company seçildiğinde department'ları filtrele
//     useEffect(() => {
//         if (activeFilter === 'companyAndDepartment' && filterValue) {
//             const selectedCompany = companies.find(c => c.name === filterValue);
//             if (selectedCompany) {
//                 // Department'ları company'ye göre filtrele
//                 const filtered = departments.filter(d => d.companyName === selectedCompany.name);
//                 setFilteredDepartments(filtered);
//                 setSecondFilterValue(''); // Department seçimini sıfırla
//             }
//         } else {
//             setFilteredDepartments(departments);
//         }
//     }, [filterValue, companies, departments, activeFilter]);

//     // Dışarı tıklayınca menüyü kapat
//     useEffect(() => {
//         const handleClickOutside = (event: MouseEvent) => {
//             if (showFilterMenu) {
//                 const target = event.target as Element;
//                 if (!target.closest('.filter-menu-container')) {
//                     setShowFilterMenu(false);
//                 }
//             }
//         };

//         document.addEventListener('mousedown', handleClickOutside);
//         return () => {
//             document.removeEventListener('mousedown', handleClickOutside);
//         };
//     }, [showFilterMenu]);

//     const handleDelete = async (id: number) => {
//         const confirmDelete = confirm('Bu personeli silmek istediğinize emin misiniz?');
//         if (!confirmDelete) return;

//         try {
//             await deleteEmployee(id);
//             setEmployees(prev => prev.filter(emp => emp.id !== id));
//             alert('Personel silindi.');
//         } catch (error: any) {
//             console.error('Silme hatası:', error);
//             if (error.response?.status === 401) {
//                 logout();
//             } else {
//                 alert('Silme işlemi başarısız.');
//             }
//         }
//     };

//     const handleEdit = (employee: Employee) => {
//         navigate(`/employee/update/${employee.id}`);
//     };

//     // Tüm filtre seçenekleri
//     const filterOptions = [
//         { key: 'firstName', label: 'Ad ile Ara', type: 'text' },
//         { key: 'lastName', label: 'Soyad ile Ara', type: 'text' },
//         { key: 'firstNameAndLastName', label: 'Ad + Soyad ile Ara', type: 'double-text' },
//         { key: 'identityNumber', label: 'TC Kimlik No ile Ara', type: 'text' },
//         { key: 'companyName', label: 'Şirket ile Ara', type: 'select' },
//         { key: 'companyAndDepartment', label: 'Şirket + Departman ile Ara', type: 'double-select' },
//     ];

//     const handleFilterSearch = async () => {
//         if (!activeFilter) {
//             alert('Lütfen filtre seçin.');
//             return;
//         }

//         // Double input'lar için kontrol
//         if (['firstNameAndLastName', 'companyAndDepartment'].includes(activeFilter)) {
//             if (!filterValue.trim() || !secondFilterValue.trim()) {
//                 alert('Lütfen her iki değeri de girin.');
//                 return;
//             }
//         } else {
//             if (!filterValue.trim()) {
//                 alert('Lütfen değer girin.');
//                 return;
//             }
//         }

//         setLoading(true);
//         setError(null);

//         try {
//             let data: Employee[] = [];

//             switch (activeFilter) {
//                 case 'firstName':
//                     data = await findByFirstName(filterValue.trim());
//                     break;
//                 case 'lastName':
//                     data = await findByLastName(filterValue.trim());
//                     break;
//                 case 'firstNameAndLastName':
//                     data = await findByFirstNameAndLastName(filterValue.trim(), secondFilterValue.trim());
//                     break;
//                 case 'identityNumber':
//                     const employees = await findByIdentityNumber(filterValue.trim());
//                     console.log('Gelen veri:', employees);
//                     data = employees;
//                     break;

//                 case 'companyName':
//                     const selectedCompany = companies.find(c => c.name === filterValue);
//                     if (selectedCompany) {
//                         data = await findByCompanyId(selectedCompany.id);
//                     }
//                     break;
//                 case 'companyAndDepartment':
//                     const company = companies.find(c => c.name === filterValue);
//                     const department = departments.find(d => d.name === secondFilterValue);
//                     if (company && department) {
//                         data = await findEmployeesByCompanyAndDepartment(company.id, department.id);
//                     }
//                     break;
//                 default:
//                     throw new Error('Geçersiz filtre türü');
//             }

//             setEmployees(data);
//             setShowFilterMenu(false);

//         } catch (error: any) {
//             console.error('Filtre arama hatası:', error);
//             if (error.response?.status === 401) {
//                 logout();
//             } else {
//                 setError('Arama sırasında bir hata oluştu.');
//             }
//         } finally {
//             setLoading(false);
//         }
//     };

//     const clearFilter = () => {
//         setActiveFilter(null);
//         setFilterValue('');
//         setSecondFilterValue('');
//         setShowFilterMenu(false);
//         fetchEmployees();
//     };

//     // Filtre menüsünü açarken eski aramaları temizle
//     const openFilterMenu = () => {
//         setActiveFilter(null);
//         setFilterValue('');
//         setSecondFilterValue('');
//         setShowFilterMenu(true);
//     };

//     if (!isAuthenticated) {
//         return <div>Yetkilendirme kontrol ediliyor...</div>;
//     }

//     return (
//         <div className="min-h-screen bg-gray-50">
//             {/* Ana Container - Tam ekran genişlik */}
//             <div className="w-full px-4 sm:px-6 py-6">
//                 <h1 className="text-2xl font-bold mb-6 text-center text-gray-800">Personel Listesi</h1>

//                 {/* Filtre Butonu */}
//                 <div className="mb-6 flex justify-end">
//                     <div className="relative filter-menu-container">
//                         <button
//                             onClick={openFilterMenu}
//                             className="bg-purple-600 hover:bg-purple-700 text-white py-2 px-4 rounded-md flex items-center gap-2 shadow-md"
//                             disabled={loading}
//                         >
//                             <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
//                                 <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 4a1 1 0 011-1h16a1 1 0 011 1v2.586a1 1 0 01-.293.707l-6.414 6.414a1 1 0 00-.293.707v4.586l-4-2v-2.586a1 1 0 00-.293-.707L3.293 7.293A1 1 0 013 6.586V4z" />
//                             </svg>
//                             Filtrele
//                         </button>


//                         {/* Filtre Dropdown Menüsü */}
//                         {showFilterMenu && (
//                             <div className="absolute right-0 mt-2 w-96 bg-white border border-gray-300 rounded-lg shadow-xl z-20">
//                                 <div className="p-6">
//                                     <h3 className="text-lg font-semibold mb-4 text-gray-800">Filtre Seçenekleri</h3>

//                                     {/* Filtre Seçimi */}
//                                     <div className="mb-4">
//                                         <label className="block text-sm font-medium text-gray-700 mb-2">
//                                             Filtre Türü:
//                                         </label>
//                                         <select
//                                             value={activeFilter || ''}
//                                             onChange={(e) => {
//                                                 setActiveFilter(e.target.value || null);
//                                                 setFilterValue('');
//                                                 setSecondFilterValue('');
//                                             }}
//                                             className="w-full p-3 border border-gray-300 rounded-md focus:ring-2 focus:ring-purple-500 focus:border-transparent"
//                                         >
//                                             <option value="">Filtre Seçin</option>
//                                             {filterOptions.map(option => (
//                                                 <option key={`filter-option-${option.key}`} value={option.key}>
//                                                     {option.label}
//                                                 </option>
//                                             ))}
//                                         </select>
//                                     </div>

//                                     {/* Değer Girişleri */}
//                                     {activeFilter && (
//                                         <div className="mb-6 space-y-4">
//                                             {/* Tek text input */}
//                                             {['firstName', 'lastName', 'identityNumber'].includes(activeFilter) && (
//                                                 <div>
//                                                     <label className="block text-sm font-medium text-gray-700 mb-2">
//                                                         {activeFilter === 'firstName' ? 'Ad:' :
//                                                             activeFilter === 'lastName' ? 'Soyad:' : 'TC Kimlik No:'}
//                                                     </label>
//                                                     <input
//                                                         type="text"
//                                                         placeholder="Aranacak değeri girin..."
//                                                         value={filterValue}
//                                                         onChange={(e) => setFilterValue(e.target.value)}
//                                                         className="w-full p-3 border border-gray-300 rounded-md focus:ring-2 focus:ring-purple-500 focus:border-transparent"
//                                                         onKeyPress={(e) => e.key === 'Enter' && handleFilterSearch()}
//                                                     />
//                                                 </div>
//                                             )}

//                                             {/* Çift text input (Ad + Soyad) */}
//                                             {activeFilter === 'firstNameAndLastName' && (
//                                                 <>
//                                                     <div>
//                                                         <label className="block text-sm font-medium text-gray-700 mb-2">Ad:</label>
//                                                         <input
//                                                             type="text"
//                                                             placeholder="Ad girin..."
//                                                             value={filterValue}
//                                                             onChange={(e) => setFilterValue(e.target.value)}
//                                                             className="w-full p-3 border border-gray-300 rounded-md focus:ring-2 focus:ring-purple-500 focus:border-transparent"
//                                                         />
//                                                     </div>
//                                                     <div>
//                                                         <label className="block text-sm font-medium text-gray-700 mb-2">Soyad:</label>
//                                                         <input
//                                                             type="text"
//                                                             placeholder="Soyad girin..."
//                                                             value={secondFilterValue}
//                                                             onChange={(e) => setSecondFilterValue(e.target.value)}
//                                                             className="w-full p-3 border border-gray-300 rounded-md focus:ring-2 focus:ring-purple-500 focus:border-transparent"
//                                                             onKeyPress={(e) => e.key === 'Enter' && handleFilterSearch()}
//                                                         />
//                                                     </div>
//                                                 </>
//                                             )}

//                                             {/* Company select */}
//                                             {activeFilter === 'companyName' && (
//                                                 <div>
//                                                     <label className="block text-sm font-medium text-gray-700 mb-2">Şirket:</label>
//                                                     <select
//                                                         value={filterValue}
//                                                         onChange={(e) => setFilterValue(e.target.value)}
//                                                         className="w-full p-3 border border-gray-300 rounded-md focus:ring-2 focus:ring-purple-500 focus:border-transparent"
//                                                     >
//                                                         <option value="">Şirket Seçin</option>
//                                                         {companies.map(company => (
//                                                             <option key={`company-${company.id}`} value={company.name}>
//                                                                 {company.name}
//                                                             </option>
//                                                         ))}
//                                                     </select>
//                                                 </div>
//                                             )}

//                                             {/* Company + Department çift select */}
//                                             {activeFilter === 'companyAndDepartment' && (
//                                                 <>
//                                                     <div>
//                                                         <label className="block text-sm font-medium text-gray-700 mb-2">Şirket:</label>
//                                                         <select
//                                                             value={filterValue}
//                                                             onChange={(e) => setFilterValue(e.target.value)}
//                                                             className="w-full p-3 border border-gray-300 rounded-md focus:ring-2 focus:ring-purple-500 focus:border-transparent"
//                                                         >
//                                                             <option value="">Şirket Seçin</option>
//                                                             {companies.map(company => (
//                                                                 <option key={`company-dept-${company.id}`} value={company.name}>
//                                                                     {company.name}
//                                                                 </option>
//                                                             ))}
//                                                         </select>
//                                                     </div>
//                                                     <div>
//                                                         <label className="block text-sm font-medium text-gray-700 mb-2">Departman:</label>
//                                                         <select
//                                                             value={secondFilterValue}
//                                                             onChange={(e) => setSecondFilterValue(e.target.value)}
//                                                             className="w-full p-3 border border-gray-300 rounded-md focus:ring-2 focus:ring-purple-500 focus:border-transparent"
//                                                             disabled={!filterValue}
//                                                         >
//                                                             <option value="">Departman Seçin</option>
//                                                             {filteredDepartments.map(department => (
//                                                                 <option key={`filtered-dept-${department.id}`} value={department.name}>
//                                                                     {department.name}
//                                                                 </option>
//                                                             ))}
//                                                         </select>
//                                                         {!filterValue && (
//                                                             <p className="text-xs text-gray-500 mt-1">Önce şirket seçin</p>
//                                                         )}
//                                                     </div>
//                                                 </>
//                                             )}
//                                         </div>
//                                     )}

//                                     {/* Butonlar */}
//                                     <div className="flex gap-3">
//                                         <button
//                                             onClick={handleFilterSearch}
//                                             disabled={loading}
//                                             className="flex-1 bg-blue-600 hover:bg-blue-700 disabled:bg-gray-400 text-white py-3 px-4 rounded-md font-medium transition-colors"
//                                         >
//                                             {loading ? 'Arıyor...' : 'Ara'}
//                                         </button>
//                                         <button
//                                             onClick={clearFilter}
//                                             className="flex-1 bg-gray-600 hover:bg-gray-700 text-white py-3 px-4 rounded-md font-medium transition-colors"
//                                         >
//                                             Temizle
//                                         </button>
//                                     </div>
//                                 </div>
//                             </div>
//                         )}
//                     </div>
//                 </div>

//                 {error && (
//                     <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-lg mb-6">
//                         <div className="flex">
//                             <div className="flex-shrink-0">
//                                 <svg className="h-5 w-5 text-red-400" viewBox="0 0 20 20" fill="currentColor">
//                                     <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM8.707 7.293a1 1 0 00-1.414 1.414L8.586 10l-1.293 1.293a1 1 0 101.414 1.414L10 11.414l1.293 1.293a1 1 0 001.414-1.414L11.414 10l1.293-1.293a1 1 0 00-1.414-1.414L10 8.586 8.707 7.293z" clipRule="evenodd" />
//                                 </svg>
//                             </div>
//                             <div className="ml-3">
//                                 <p className="text-sm">{error}</p>
//                             </div>
//                         </div>
//                     </div>
//                 )}

//                 {loading && (
//                     <div className="text-center py-8">
//                         <div className="inline-flex items-center px-4 py-2 font-semibold leading-6 text-sm shadow rounded-md text-gray-500 bg-white">
//                             <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-gray-500" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
//                                 <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
//                                 <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
//                             </svg>
//                             Yükleniyor...
//                         </div>
//                     </div>
//                 )}

//                 {/* Responsive Tablo - Yan kaydırma olmadan */}
//                 <div className="bg-white rounded-lg shadow-lg overflow-hidden">
//                     <div className="overflow-x-auto">
//                         <table className="w-full table-fixed border-collapse">
//                             <thead className="bg-gradient-to-r from-gray-50 to-gray-100">
//                                 <tr className="h-16">
//                                     <th className="px-2 py-3 text-left text-xs font-semibold text-gray-900 uppercase tracking-wider w-12 border-r border-gray-200">ID</th>
//                                     <th className="px-2 py-3 text-left text-xs font-semibold text-gray-900 uppercase tracking-wider w-20 border-r border-gray-200">Ad</th>
//                                     <th className="px-2 py-3 text-left text-xs font-semibold text-gray-900 uppercase tracking-wider w-20 border-r border-gray-200">Soyad</th>
//                                     <th className="px-2 py-3 text-left text-xs font-semibold text-gray-900 uppercase tracking-wider w-32 border-r border-gray-200">Email</th>
//                                     <th className="px-2 py-3 text-left text-xs font-semibold text-gray-900 uppercase tracking-wider w-24 border-r border-gray-200">Departman</th>
//                                     <th className="px-2 py-3 text-left text-xs font-semibold text-gray-900 uppercase tracking-wider w-20 border-r border-gray-200">Şirket</th>
//                                     <th className="px-2 py-3 text-left text-xs font-semibold text-gray-900 uppercase tracking-wider w-24 border-r border-gray-200">TC No</th>
//                                     <th className="px-2 py-3 text-left text-xs font-semibold text-gray-900 uppercase tracking-wider w-20 border-r border-gray-200">Pozisyon</th>
//                                     <th className="px-2 py-3 text-left text-xs font-semibold text-gray-900 uppercase tracking-wider w-16 border-r border-gray-200">Kıdem</th>
//                                     <th className="px-2 py-3 text-left text-xs font-semibold text-gray-900 uppercase tracking-wider w-32 border-r border-gray-200">Adres</th>
//                                     <th className="px-2 py-3 text-left text-xs font-semibold text-gray-900 uppercase tracking-wider w-20 border-r border-gray-200">Maaş</th>
//                                     <th className="px-2 py-3 text-left text-xs font-semibold text-gray-900 uppercase tracking-wider w-16 border-r border-gray-200">Cinsiyet</th>
//                                     <th className="px-2 py-3 text-left text-xs font-semibold text-gray-900 uppercase tracking-wider w-24 border-r border-gray-200">Telefon</th>
//                                     <th className="px-2 py-3 text-left text-xs font-semibold text-gray-900 uppercase tracking-wider w-24">İşlemler</th>
//                                 </tr>
//                             </thead>
//                             <tbody className="bg-white divide-y divide-gray-200">
//                                 {employees.length > 0 ? (
//                                     employees.map(emp => (
//                                         <tr key={`employee-${emp.id}`} className="hover:bg-blue-50 transition-colors duration-150 h-20 border-b border-gray-200">
//                                             <td className="px-2 py-3 text-gray-900 font-medium text-sm align-top border-r border-gray-100">{emp.id}</td>
//                                             <td className="px-2 py-3 text-gray-900 text-sm break-words align-top border-r border-gray-100 leading-relaxed">{emp.firstName}</td>
//                                             <td className="px-2 py-3 text-gray-900 text-sm break-words align-top border-r border-gray-100 leading-relaxed">{emp.lastName}</td>
//                                             <td className="px-2 py-3 text-gray-900 text-sm break-all align-top border-r border-gray-100 leading-relaxed">{emp.email}</td>
//                                             <td className="px-2 py-3 text-gray-900 text-sm break-words align-top border-r border-gray-100 leading-relaxed">{emp.departmentName}</td>
//                                             <td className="px-2 py-3 text-gray-900 text-sm break-words align-top border-r border-gray-100 leading-relaxed">{emp.companyName}</td>
//                                             <td className="px-2 py-3 text-gray-900 text-sm font-mono break-all align-top border-r border-gray-100">{emp.identityNumber}</td>
//                                             <td className="px-2 py-3 text-gray-900 text-sm break-words align-top border-r border-gray-100 leading-relaxed">{emp.position}</td>
//                                             <td className="px-2 py-3 text-gray-900 text-sm align-top border-r border-gray-100">{emp.seniority}</td>
//                                             <td className="px-2 py-3 text-gray-900 text-sm break-words align-top border-r border-gray-100 leading-relaxed">
//                                                 {emp.address}
//                                             </td>
//                                             <td className="px-2 py-3 text-gray-900 text-sm font-medium text-green-600 break-words align-top border-r border-gray-100 leading-relaxed">
//                                                 {(emp.salary || 0).toLocaleString('tr-TR')} ₺
//                                             </td>
//                                             <td className="px-2 py-3 text-gray-900 text-sm align-top border-r border-gray-100">{emp.gender}</td>
//                                             <td className="px-2 py-3 text-gray-900 text-sm font-mono break-all align-top border-r border-gray-100">{emp.phoneNumber}</td>
//                                             <td className="px-2 py-3 text-gray-900 align-top">
//                                                 <div className="flex flex-col gap-1">
//                                                     <button
//                                                         key={`edit-btn-${emp.id}`}
//                                                         onClick={() => handleEdit(emp)}
//                                                         className="bg-blue-600 hover:bg-blue-700 text-white px-2 py-1 rounded text-xs font-medium transition-colors duration-150 shadow-sm w-full"
//                                                     >
//                                                         Düzenle
//                                                     </button>
//                                                     <button
//                                                         key={`delete-btn-${emp.id}`}
//                                                         onClick={() => handleDelete(emp.id)}
//                                                         className="bg-red-600 hover:bg-red-700 text-white px-2 py-1 rounded text-xs font-medium transition-colors duration-150 shadow-sm w-full"
//                                                     >
//                                                         Sil
//                                                     </button>
//                                                 </div>
//                                             </td>
//                                         </tr>
//                                     ))
//                                 ) : (
//                                     <tr>
//                                         <td colSpan={14} className="px-6 py-12 text-center text-gray-500 text-lg">
//                                             {loading ? (
//                                                 <div className="flex items-center justify-center">
//                                                     <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-gray-500" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
//                                                         <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
//                                                         <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
//                                                     </svg>
//                                                     Yükleniyor...
//                                                 </div>
//                                             ) : 'Personel bulunamadı.'}
//                                         </td>
//                                     </tr>
//                                 )}
//                             </tbody>
//                         </table>
//                     </div>
//                 </div>

//                 {/* Personel sayısı bilgisi */}
//                 {employees.length > 0 && (
//                     <div className="mt-4 text-center text-gray-600">
//                         Toplam {employees.length} personel listeleniyor.
//                     </div>
//                 )}
//             </div>
//         </div>
//     );
// };

// export default EmployeeList;




















import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {
    getAllEmployees,
    deleteEmployee,
    findByIdentityNumber,
    findByFirstNameAndLastName,
    findByFirstName,
    findByLastName,
    findByDepartmentId,
    findByCompanyId,
    findEmployeesByCompanyAndDepartment,
    getAllCompanies,
    getAllDepartments
} from '../services/employeeService';
import { useAuth } from '../context/AuthContext';
import type { Employee } from '../types/Employee';
import type { Company } from '../types/Company';
import type { Department } from '../types/Department';

const EmployeeList: React.FC = () => {
    const { isAuthenticated, isAdmin, logout } = useAuth();
    const navigate = useNavigate();
    const [employees, setEmployees] = useState<Employee[]>([]);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState<string | null>(null);

    // Filtre state'leri
    const [showFilterMenu, setShowFilterMenu] = useState(false);
    const [activeFilter, setActiveFilter] = useState<string | null>(null);
    const [filterValue, setFilterValue] = useState('');
    const [secondFilterValue, setSecondFilterValue] = useState('');

    // Company ve Department listeleri
    const [companies, setCompanies] = useState<Company[]>([]);
    const [departments, setDepartments] = useState<Department[]>([]);
    const [filteredDepartments, setFilteredDepartments] = useState<Department[]>([]);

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

    // Company ve Department listelerini backend'den çek
    const fetchCompaniesAndDepartments = async () => {
        try {
            const [companiesData, departmentsData] = await Promise.all([
                getAllCompanies(),
                getAllDepartments()
            ]);

            setCompanies(companiesData);
            setDepartments(departmentsData);
            setFilteredDepartments(departmentsData);

        } catch (error) {
            console.error('Company/Department listesi alınamadı:', error);
            setError('Şirket ve departman listesi yüklenirken hata oluştu.');
        }
    };

    useEffect(() => {
        if (isAuthenticated) {
            fetchEmployees();
            fetchCompaniesAndDepartments();
        }
    }, [isAuthenticated]);

    // Company seçildiğinde department'ları filtrele
    useEffect(() => {
        if (activeFilter === 'companyAndDepartment' && filterValue) {
            const selectedCompany = companies.find(c => c.name === filterValue);
            if (selectedCompany) {
                // Department'ları company'ye göre filtrele
                const filtered = departments.filter(d => d.companyName === selectedCompany.name);
                setFilteredDepartments(filtered);
                setSecondFilterValue(''); // Department seçimini sıfırla
            }
        } else {
            setFilteredDepartments(departments);
        }
    }, [filterValue, companies, departments, activeFilter]);

    // Dışarı tıklayınca menüyü kapat
    useEffect(() => {
        const handleClickOutside = (event: MouseEvent) => {
            if (showFilterMenu) {
                const target = event.target as Element;
                if (!target.closest('.filter-menu-container')) {
                    setShowFilterMenu(false);
                }
            }
        };

        document.addEventListener('mousedown', handleClickOutside);
        return () => {
            document.removeEventListener('mousedown', handleClickOutside);
        };
    }, [showFilterMenu]);

    const handleDelete = async (id: number) => {
        if (!isAdmin) {
            alert('Bu işlem için yetkiniz bulunmamaktadır. Sadece admin kullanıcılar personel silebilir.');
            return;
        }

        const confirmDelete = confirm('Bu personeli silmek istediğinize emin misiniz?');
        if (!confirmDelete) return;

        try {
            await deleteEmployee(id);
            setEmployees(prev => prev.filter(emp => emp.id !== id));
            alert('Personel silindi.');
        } catch (error: any) {
            console.error('Silme hatası:', error);

            const errorMessage = error.response?.status === 403 ?
                'Bu işlem için yetkiniz bulunmamaktadır.' :
                'Silme işlemi başarısız.';

            alert(errorMessage);

            if (error.response?.status === 401) {
                logout();
            }
        }
    };

    const handleEdit = (employee: Employee) => {
        if (!isAdmin) {
            alert('Bu işlem için yetkiniz bulunmamaktadır. Sadece admin kullanıcılar personel düzenleyebilir.');
            return;
        }
        navigate(`/employee/update/${employee.id}`);
    };

    // Tüm filtre seçenekleri
    const filterOptions = [
        { key: 'firstName', label: 'Ad ile Ara', type: 'text' },
        { key: 'lastName', label: 'Soyad ile Ara', type: 'text' },
        { key: 'firstNameAndLastName', label: 'Ad + Soyad ile Ara', type: 'double-text' },
        { key: 'identityNumber', label: 'TC Kimlik No ile Ara', type: 'text' },
        { key: 'companyName', label: 'Şirket ile Ara', type: 'select' },
        { key: 'companyAndDepartment', label: 'Şirket + Departman ile Ara', type: 'double-select' },
    ];

    const handleFilterSearch = async () => {
        if (!activeFilter) {
            alert('Lütfen filtre seçin.');
            return;
        }

        // Double input'lar için kontrol
        if (['firstNameAndLastName', 'companyAndDepartment'].includes(activeFilter)) {
            if (!filterValue.trim() || !secondFilterValue.trim()) {
                alert('Lütfen her iki değeri de girin.');
                return;
            }
        } else {
            if (!filterValue.trim()) {
                alert('Lütfen değer girin.');
                return;
            }
        }

        setLoading(true);
        setError(null);

        try {
            let data: Employee[] = [];

            switch (activeFilter) {
                case 'firstName':
                    data = await findByFirstName(filterValue.trim());
                    break;
                case 'lastName':
                    data = await findByLastName(filterValue.trim());
                    break;
                case 'firstNameAndLastName':
                    data = await findByFirstNameAndLastName(filterValue.trim(), secondFilterValue.trim());
                    break;
                case 'identityNumber':
                    const employees = await findByIdentityNumber(filterValue.trim());
                    console.log('Gelen veri:', employees);
                    data = employees;
                    break;

                case 'companyName':
                    const selectedCompany = companies.find(c => c.name === filterValue);
                    if (selectedCompany) {
                        data = await findByCompanyId(selectedCompany.id);
                    }
                    break;
                case 'companyAndDepartment':
                    const company = companies.find(c => c.name === filterValue);
                    const department = departments.find(d => d.name === secondFilterValue);
                    if (company && department) {
                        data = await findEmployeesByCompanyAndDepartment(company.id, department.id);
                    }
                    break;
                default:
                    throw new Error('Geçersiz filtre türü');
            }

            setEmployees(data);
            setShowFilterMenu(false);

        } catch (error: any) {
            console.error('Filtre arama hatası:', error);
            if (error.response?.status === 401) {
                logout();
            } else {
                setError('Aradığınız kriterlere göre bir personel bulunamadı.');
            }
        } finally {
            setLoading(false);
        }
    };

    const clearFilter = () => {
        setActiveFilter(null);
        setFilterValue('');
        setSecondFilterValue('');
        setShowFilterMenu(false);
        fetchEmployees();
    };

    // Filtre menüsünü açarken eski aramaları temizle
    const openFilterMenu = () => {
        setActiveFilter(null);
        setFilterValue('');
        setSecondFilterValue('');
        setShowFilterMenu(true);
    };

    if (!isAuthenticated) {
        return <div>Yetkilendirme kontrol ediliyor...</div>;
    }

    return (
        <div className="min-h-screen bg-gray-50">
            {/* Ana Container - Tam ekran genişlik */}
            <div className="w-full px-4 sm:px-6 py-6">
                <h1 className="text-2xl font-bold mb-6 text-center text-gray-800">Personel Listesi</h1>

                {/* Filtre Butonu */}
                <div className="mb-6 flex justify-end">
                    <div className="relative filter-menu-container">
                        <button
                            onClick={openFilterMenu}
                            className="bg-purple-600 hover:bg-purple-700 text-white py-2 px-4 rounded-md flex items-center gap-2 shadow-md"
                            disabled={loading}
                        >
                            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 4a1 1 0 011-1h16a1 1 0 011 1v2.586a1 1 0 01-.293.707l-6.414 6.414a1 1 0 00-.293.707v4.586l-4-2v-2.586a1 1 0 00-.293-.707L3.293 7.293A1 1 0 013 6.586V4z" />
                            </svg>
                            Filtrele
                        </button>

                        {/* Filtre Dropdown Menüsü */}
                        {showFilterMenu && (
                            <div className="absolute right-0 mt-2 w-96 bg-white border border-gray-300 rounded-lg shadow-xl z-20">
                                <div className="p-6">
                                    <h3 className="text-lg font-semibold mb-4 text-gray-800">Filtre Seçenekleri</h3>

                                    {/* Filtre Seçimi */}
                                    <div className="mb-4">
                                        <label className="block text-sm font-medium text-gray-700 mb-2">
                                            Filtre Türü:
                                        </label>
                                        <select
                                            value={activeFilter || ''}
                                            onChange={(e) => {
                                                setActiveFilter(e.target.value || null);
                                                setFilterValue('');
                                                setSecondFilterValue('');
                                            }}
                                            className="w-full p-3 border border-gray-300 rounded-md focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                                        >
                                            <option value="">Filtre Seçin</option>
                                            {filterOptions.map(option => (
                                                <option key={`filter-option-${option.key}`} value={option.key}>
                                                    {option.label}
                                                </option>
                                            ))}
                                        </select>
                                    </div>

                                    {/* Değer Girişleri */}
                                    {activeFilter && (
                                        <div className="mb-6 space-y-4">
                                            {/* Tek text input */}
                                            {['firstName', 'lastName', 'identityNumber'].includes(activeFilter) && (
                                                <div>
                                                    <label className="block text-sm font-medium text-gray-700 mb-2">
                                                        {activeFilter === 'firstName' ? 'Ad:' :
                                                            activeFilter === 'lastName' ? 'Soyad:' : 'TC Kimlik No:'}
                                                    </label>
                                                    <input
                                                        type="text"
                                                        placeholder="Aranacak değeri girin..."
                                                        value={filterValue}
                                                        onChange={(e) => setFilterValue(e.target.value)}
                                                        className="w-full p-3 border border-gray-300 rounded-md focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                                                        onKeyPress={(e) => e.key === 'Enter' && handleFilterSearch()}
                                                    />
                                                </div>
                                            )}

                                            {/* Çift text input (Ad + Soyad) */}
                                            {activeFilter === 'firstNameAndLastName' && (
                                                <>
                                                    <div>
                                                        <label className="block text-sm font-medium text-gray-700 mb-2">Ad:</label>
                                                        <input
                                                            type="text"
                                                            placeholder="Ad girin..."
                                                            value={filterValue}
                                                            onChange={(e) => setFilterValue(e.target.value)}
                                                            className="w-full p-3 border border-gray-300 rounded-md focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                                                        />
                                                    </div>
                                                    <div>
                                                        <label className="block text-sm font-medium text-gray-700 mb-2">Soyad:</label>
                                                        <input
                                                            type="text"
                                                            placeholder="Soyad girin..."
                                                            value={secondFilterValue}
                                                            onChange={(e) => setSecondFilterValue(e.target.value)}
                                                            className="w-full p-3 border border-gray-300 rounded-md focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                                                            onKeyPress={(e) => e.key === 'Enter' && handleFilterSearch()}
                                                        />
                                                    </div>
                                                </>
                                            )}

                                            {/* Company select */}
                                            {activeFilter === 'companyName' && (
                                                <div>
                                                    <label className="block text-sm font-medium text-gray-700 mb-2">Şirket:</label>
                                                    <select
                                                        value={filterValue}
                                                        onChange={(e) => setFilterValue(e.target.value)}
                                                        className="w-full p-3 border border-gray-300 rounded-md focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                                                    >
                                                        <option value="">Şirket Seçin</option>
                                                        {companies.map(company => (
                                                            <option key={`company-${company.id}`} value={company.name}>
                                                                {company.name}
                                                            </option>
                                                        ))}
                                                    </select>
                                                </div>
                                            )}

                                            {/* Company + Department çift select */}
                                            {activeFilter === 'companyAndDepartment' && (
                                                <>
                                                    <div>
                                                        <label className="block text-sm font-medium text-gray-700 mb-2">Şirket:</label>
                                                        <select
                                                            value={filterValue}
                                                            onChange={(e) => setFilterValue(e.target.value)}
                                                            className="w-full p-3 border border-gray-300 rounded-md focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                                                        >
                                                            <option value="">Şirket Seçin</option>
                                                            {companies.map(company => (
                                                                <option key={`company-dept-${company.id}`} value={company.name}>
                                                                    {company.name}
                                                                </option>
                                                            ))}
                                                        </select>
                                                    </div>
                                                    <div>
                                                        <label className="block text-sm font-medium text-gray-700 mb-2">Departman:</label>
                                                        <select
                                                            value={secondFilterValue}
                                                            onChange={(e) => setSecondFilterValue(e.target.value)}
                                                            className="w-full p-3 border border-gray-300 rounded-md focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                                                            disabled={!filterValue}
                                                        >
                                                            <option value="">Departman Seçin</option>
                                                            {filteredDepartments.map(department => (
                                                                <option key={`filtered-dept-${department.id}`} value={department.name}>
                                                                    {department.name}
                                                                </option>
                                                            ))}
                                                        </select>
                                                        {!filterValue && (
                                                            <p className="text-xs text-gray-500 mt-1">Önce şirket seçin</p>
                                                        )}
                                                    </div>
                                                </>
                                            )}
                                        </div>
                                    )}

                                    {/* Butonlar */}
                                    <div className="flex gap-3">
                                        <button
                                            onClick={handleFilterSearch}
                                            disabled={loading}
                                            className="flex-1 bg-blue-600 hover:bg-blue-700 disabled:bg-gray-400 text-white py-3 px-4 rounded-md font-medium transition-colors"
                                        >
                                            {loading ? 'Arıyor...' : 'Ara'}
                                        </button>
                                        <button
                                            onClick={clearFilter}
                                            className="flex-1 bg-gray-600 hover:bg-gray-700 text-white py-3 px-4 rounded-md font-medium transition-colors"
                                        >
                                            Temizle
                                        </button>
                                    </div>
                                </div>
                            </div>
                        )}
                    </div>
                </div>

                {error && (
                    <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-lg mb-6">
                        <div className="flex">
                            <div className="flex-shrink-0">
                                <svg className="h-5 w-5 text-red-400" viewBox="0 0 20 20" fill="currentColor">
                                    <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM8.707 7.293a1 1 0 00-1.414 1.414L8.586 10l-1.293 1.293a1 1 0 101.414 1.414L10 11.414l1.293 1.293a1 1 0 001.414-1.414L11.414 10l1.293-1.293a1 1 0 00-1.414-1.414L10 8.586 8.707 7.293z" clipRule="evenodd" />
                                </svg>
                            </div>
                            <div className="ml-3">
                                <p className="text-sm">{error}</p>
                            </div>
                        </div>
                    </div>
                )}

                {loading && (
                    <div className="text-center py-8">
                        <div className="inline-flex items-center px-4 py-2 font-semibold leading-6 text-sm shadow rounded-md text-gray-500 bg-white">
                            <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-gray-500" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                                <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                                <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                            </svg>
                            Yükleniyor...
                        </div>
                    </div>
                )}

                {/* Responsive Tablo - Yan kaydırma olmadan */}
                <div className="bg-white rounded-lg shadow-lg overflow-hidden">
                    <div className="overflow-x-auto">
                        <table className="w-full table-fixed border-collapse">
                            <thead className="bg-gradient-to-r from-gray-50 to-gray-100">
                                <tr className="h-16">
                                    <th className="px-2 py-3 text-left text-xs font-semibold text-gray-900 uppercase tracking-wider w-12 border-r border-gray-200">ID</th>
                                    <th className="px-2 py-3 text-left text-xs font-semibold text-gray-900 uppercase tracking-wider w-20 border-r border-gray-200">Ad</th>
                                    <th className="px-2 py-3 text-left text-xs font-semibold text-gray-900 uppercase tracking-wider w-20 border-r border-gray-200">Soyad</th>
                                    <th className="px-2 py-3 text-left text-xs font-semibold text-gray-900 uppercase tracking-wider w-32 border-r border-gray-200">Email</th>
                                    <th className="px-2 py-3 text-left text-xs font-semibold text-gray-900 uppercase tracking-wider w-24 border-r border-gray-200">Departman</th>
                                    <th className="px-2 py-3 text-left text-xs font-semibold text-gray-900 uppercase tracking-wider w-20 border-r border-gray-200">Şirket</th>
                                    <th className="px-2 py-3 text-left text-xs font-semibold text-gray-900 uppercase tracking-wider w-24 border-r border-gray-200">TC No</th>
                                    <th className="px-2 py-3 text-left text-xs font-semibold text-gray-900 uppercase tracking-wider w-20 border-r border-gray-200">Pozisyon</th>
                                    <th className="px-2 py-3 text-left text-xs font-semibold text-gray-900 uppercase tracking-wider w-16 border-r border-gray-200">Kıdem</th>
                                    <th className="px-2 py-3 text-left text-xs font-semibold text-gray-900 uppercase tracking-wider w-32 border-r border-gray-200">Adres</th>
                                    <th className="px-2 py-3 text-left text-xs font-semibold text-gray-900 uppercase tracking-wider w-20 border-r border-gray-200">Maaş</th>
                                    <th className="px-2 py-3 text-left text-xs font-semibold text-gray-900 uppercase tracking-wider w-16 border-r border-gray-200">Cinsiyet</th>
                                    <th className="px-2 py-3 text-left text-xs font-semibold text-gray-900 uppercase tracking-wider w-24 border-r border-gray-200">Telefon</th>
                                    <th className="px-2 py-3 text-left text-xs font-semibold text-gray-900 uppercase tracking-wider w-24">İşlemler</th>
                                </tr>
                            </thead>
                            <tbody className="bg-white divide-y divide-gray-200">
                                {employees.length > 0 ? (
                                    employees.map(emp => (
                                        <tr key={`employee-${emp.id}`} className="hover:bg-blue-50 transition-colors duration-150 h-20 border-b border-gray-200">
                                            <td className="px-2 py-3 text-gray-900 font-medium text-sm align-top border-r border-gray-100">{emp.id}</td>
                                            <td className="px-2 py-3 text-gray-900 text-sm break-words align-top border-r border-gray-100 leading-relaxed">{emp.firstName}</td>
                                            <td className="px-2 py-3 text-gray-900 text-sm break-words align-top border-r border-gray-100 leading-relaxed">{emp.lastName}</td>
                                            <td className="px-2 py-3 text-gray-900 text-sm break-all align-top border-r border-gray-100 leading-relaxed">{emp.email}</td>
                                            <td className="px-2 py-3 text-gray-900 text-sm break-words align-top border-r border-gray-100 leading-relaxed">{emp.departmentName}</td>
                                            <td className="px-2 py-3 text-gray-900 text-sm break-words align-top border-r border-gray-100 leading-relaxed">{emp.companyName}</td>
                                            <td className="px-2 py-3 text-gray-900 text-sm break-all align-top border-r border-gray-100 leading-relaxed">{emp.identityNumber}</td>
                                            <td className="px-2 py-3 text-gray-900 text-sm break-words align-top border-r border-gray-100 leading-relaxed">{emp.position}</td>
                                            <td className="px-2 py-3 text-gray-900 text-sm break-words align-top border-r border-gray-100 leading-relaxed">{emp.seniority} </td>
                                            <td className="px-2 py-3 text-gray-900 text-sm break-words align-top border-r border-gray-100 leading-relaxed">{emp.address}</td>
                                            <td className="px-2 py-3 text-gray-900 text-sm break-words align-top border-r border-gray-100 leading-relaxed">{emp.salary?.toLocaleString('tr-TR')}₺</td>
                                            <td className="px-2 py-3 text-gray-900 text-sm break-words align-top border-r border-gray-100 leading-relaxed">
                                                {emp.gender === 'MALE' ? 'Erkek' : emp.gender === 'FEMALE' ? 'Kadın' : emp.gender}
                                            </td>
                                            <td className="px-2 py-3 text-gray-900 text-sm break-all align-top border-r border-gray-100 leading-relaxed">{emp.phoneNumber}</td>
                                            <td className="px-2 py-3 text-sm align-top">
                                                <div className="flex flex-col gap-2">
                                                    {isAdmin && (
                                                        <>
                                                            <button
                                                                onClick={() => handleEdit(emp)}
                                                                className="bg-blue-500 hover:bg-blue-600 text-white py-1 px-2 rounded text-xs font-medium transition-colors duration-200 w-full"
                                                            >
                                                                Düzenle
                                                            </button>
                                                            <button
                                                                onClick={() => handleDelete(emp.id)}
                                                                className="bg-red-500 hover:bg-red-600 text-white py-1 px-2 rounded text-xs font-medium transition-colors duration-200 w-full"
                                                            >
                                                                Sil
                                                            </button>
                                                        </>
                                                    )}
                                                    {!isAdmin && (
                                                        <span className="text-gray-400 text-xs">
                                                            Yetki yok
                                                        </span>
                                                    )}
                                                </div>
                                            </td>
                                        </tr>
                                    ))
                                ) : (
                                    <tr>
                                        <td colSpan={14} className="px-6 py-8 text-center text-gray-500">
                                            {loading ? 'Yükleniyor...' : 'Personel bulunamadı.'}
                                        </td>
                                    </tr>
                                )}
                            </tbody>
                        </table>
                    </div>
                </div>

                {/* Personel sayısı */}
                {employees.length > 0 && (
                    <div className="mt-4 text-center text-gray-600">
                        Toplam {employees.length} personel gösteriliyor
                    </div>
                )}


            </div>
        </div>
    );
};

export default EmployeeList;