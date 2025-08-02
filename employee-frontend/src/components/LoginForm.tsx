
// import React, { useState } from 'react';
// import axios from 'axios';
// import { useNavigate } from 'react-router-dom';
// import { useAuth } from '../context/AuthContext';

// const LoginForm = () => {
//     const { setToken } = useAuth();
//     const navigate = useNavigate();

//     const [username, setUsername] = useState('');
//     const [password, setPassword] = useState('');
//     const [loading, setLoading] = useState(false);
//     const [error, setError] = useState('');

//     const handleSubmit = async (e: React.FormEvent) => {
//         e.preventDefault();
//         setLoading(true);
//         setError('');

//         const basicAuthHeader = 'Basic ' + btoa(`${username}:${password}`);
//         console.log('Basic Auth Header:', basicAuthHeader);

//         try {
//             await axios.get('http://localhost:8080/api/employees', {
//                 headers: {
//                     Authorization: basicAuthHeader,
//                 },
//             });

//             setToken(basicAuthHeader);
//             alert('Giriş başarılı!');
//             navigate('/employees');
//         } catch (error: any) {
//             console.error('Login error:', error);
//             if (error.response?.status === 401) {
//                 setError('Kullanıcı adı veya şifre hatalı');
//             } else {
//                 setError('Giriş işlemi başarısız oldu');
//             }
//         } finally {
//             setLoading(false);
//         }
//     };


//     return (
//         <div className="min-h-screen flex items-center justify-center bg-gray-50">
//             <div className="max-w-md w-full space-y-8">
//                 <h2 className="mt-6 text-center text-3xl font-extrabold text-gray-900">Giriş Yap</h2>
//                 {error && (
//                     <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded">
//                         {error}
//                     </div>
//                 )}
//                 <form className="mt-8 space-y-6" onSubmit={handleSubmit}>
//                     <div>
//                         <label htmlFor="username" className="block text-sm font-medium text-gray-700">
//                             Kullanıcı Adı
//                         </label>
//                         <input
//                             id="username"
//                             name="username"
//                             type="text"
//                             required
//                             value={username}
//                             onChange={(e) => setUsername(e.target.value)}
//                             className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm"
//                             disabled={loading}
//                         />
//                     </div>
//                     <div>
//                         <label htmlFor="password" className="block text-sm font-medium text-gray-700">
//                             Şifre
//                         </label>
//                         <input
//                             id="password"
//                             name="password"
//                             type="password"
//                             required
//                             value={password}
//                             onChange={(e) => setPassword(e.target.value)}
//                             className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm"
//                             disabled={loading}
//                         />
//                     </div>
//                     <div>
//                         <button
//                             type="submit"
//                             disabled={loading}
//                             className="w-full py-2 px-4 bg-blue-600 hover:bg-blue-700 text-white rounded-md"
//                         >
//                             {loading ? 'Giriş Yapılıyor...' : 'Giriş Yap'}
//                         </button>
//                     </div>
//                 </form>
//             </div>
//         </div>
//     );
// };

// export default LoginForm;








import React, { useState } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const LoginForm = () => {
    const { setAuth } = useAuth();
    const navigate = useNavigate();

    const [username, setUsername] = useState('');
    const [password, setPassword] = useState('');
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState('');

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setLoading(true);
        setError('');

        try {
            const response = await axios.post('http://localhost:8080/api/auth/login', {
                username,
                password
            });

            const { token, username: userName, role } = response.data;

            setAuth(token, { username: userName, role });

            alert('Giriş başarılı!');
            navigate('/employees');

        } catch (error: any) {
            console.error('Login error:', error);
            setError(error.response?.data?.message || 'Kullanıcı adı veya şifre hatalı');
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="min-h-screen flex items-center justify-center bg-gray-50">
            <div className="max-w-md w-full space-y-8">
                <h2 className="mt-6 text-center text-3xl font-extrabold text-gray-900">Giriş Yap</h2>
                {error && (
                    <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded">
                        {error}
                    </div>
                )}
                <form className="mt-8 space-y-6" onSubmit={handleSubmit}>
                    <div>
                        <label htmlFor="username" className="block text-sm font-medium text-gray-700">
                            Kullanıcı Adı
                        </label>
                        <input
                            id="username"
                            name="username"
                            type="text"
                            required
                            value={username}
                            onChange={(e) => setUsername(e.target.value)}
                            className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm"
                            disabled={loading}
                        />
                    </div>
                    <div>
                        <label htmlFor="password" className="block text-sm font-medium text-gray-700">
                            Şifre
                        </label>
                        <input
                            id="password"
                            name="password"
                            type="password"
                            required
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                            className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm"
                            disabled={loading}
                        />
                    </div>
                    <div>
                        <button
                            type="submit"
                            disabled={loading}
                            className="w-full py-2 px-4 bg-blue-600 hover:bg-blue-700 text-white rounded-md"
                        >
                            {loading ? 'Giriş Yapılıyor...' : 'Giriş Yap'}
                        </button>
                    </div>
                </form>

                <div className="text-sm text-gray-600 text-center">
                    <p>Test hesapları:</p>
                    <p>Admin: admin / 1234</p>
                    <p>User: user / 1234</p>
                </div>
            </div>
        </div>
    );
};

export default LoginForm;