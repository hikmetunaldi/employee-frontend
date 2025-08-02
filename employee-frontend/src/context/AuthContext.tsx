
// import { createContext, useContext, useState, useEffect } from 'react';
// import type { ReactNode } from 'react';

// type AuthContextType = {
//     token: string | null;
//     setToken: (token: string | null) => void;
//     isAuthenticated: boolean;
//     logout: () => void;
// };

// const AuthContext = createContext<AuthContextType | undefined>(undefined);

// export const AuthProvider = ({ children }: { children: ReactNode }) => {
//     const [token, setTokenState] = useState<string | null>(() => localStorage.getItem('token'));

//     useEffect(() => {
//         if (token) {
//             localStorage.setItem('token', token);
//         } else {
//             localStorage.removeItem('token');
//         }
//     }, [token]);

//     const setToken = (newToken: string | null) => {
//         setTokenState(newToken);
//     };

//     const logout = () => {
//         setToken(null);
//         window.location.href = '/login';
//     };

//     const isAuthenticated = !!token;

//     return (
//         <AuthContext.Provider value={{ token, setToken, isAuthenticated, logout }}>
//             {children}
//         </AuthContext.Provider>
//     );
// };

// export const useAuth = () => {
//     const context = useContext(AuthContext);
//     if (!context) {
//         throw new Error('useAuth must be used within an AuthProvider');
//     }
//     return context;
// };








import { createContext, useContext, useState, useEffect } from 'react';
import type { ReactNode } from 'react';

type User = {
    username: string;
    role: string;
};

type AuthContextType = {
    token: string | null;
    user: User | null;
    setAuth: (token: string, user: User) => void;
    isAuthenticated: boolean;
    isAdmin: boolean;
    logout: () => void;
};

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider = ({ children }: { children: ReactNode }) => {
    const [token, setToken] = useState<string | null>(() => localStorage.getItem('token'));
    const [user, setUser] = useState<User | null>(() => {
        const savedUser = localStorage.getItem('user');
        return savedUser ? JSON.parse(savedUser) : null;
    });

    useEffect(() => {
        if (token) {
            localStorage.setItem('token', token);
        } else {
            localStorage.removeItem('token');
        }
    }, [token]);

    useEffect(() => {
        if (user) {
            localStorage.setItem('user', JSON.stringify(user));
        } else {
            localStorage.removeItem('user');
        }
    }, [user]);

    const setAuth = (newToken: string, newUser: User) => {
        setToken(newToken);
        setUser(newUser);
    };

    const logout = () => {
        setToken(null);
        setUser(null);
        window.location.href = '/login';
    };

    const isAuthenticated = !!token && !!user;
    const isAdmin = user?.role === 'ADMIN';

    return (
        <AuthContext.Provider value={{
            token,
            user,
            setAuth,
            isAuthenticated,
            isAdmin,
            logout
        }}>
            {children}
        </AuthContext.Provider>
    );
};

export const useAuth = () => {
    const context = useContext(AuthContext);
    if (!context) {
        throw new Error('useAuth must be used within an AuthProvider');
    }
    return context;
};

