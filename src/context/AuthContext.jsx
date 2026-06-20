import { createContext, useContext, useState } from 'react';
import { jwtDecode } from 'jwt-decode';
import * as authService from '../services/auth.service';

const AuthContext = createContext(null);

function getInitialUser() {
    const token = localStorage.getItem('token');
    if (!token) return null;
    try {
        return jwtDecode(token);
    } catch {
        localStorage.removeItem('token');
        return null;
    }
}

export function AuthProvider({ children }) {
    const [user, setUser] = useState(getInitialUser);
    const [loading] = useState(false);

    async function signIn(email, senha) {
        const data = await authService.login(email, senha);
        localStorage.setItem('token', data.token);
        const decoded = jwtDecode(data.token);
        setUser(decoded);
        return decoded;
    }

    function signOut() {
        localStorage.removeItem('token');
        setUser(null);
    }

    return (
        <AuthContext.Provider value={{ user, signIn, signOut, loading }}>
            {children}
        </AuthContext.Provider>
    );
}

export function useAuth() {
    return useContext(AuthContext);
}