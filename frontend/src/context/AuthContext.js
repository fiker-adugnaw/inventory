import React, { createContext, useState, useContext, useEffect } from 'react';
import { authService } from '../services/authService';
import { useNavigate } from 'react-router-dom';

export const AuthContext = createContext();

export const useAuth = () => {
    const context = useContext(AuthContext);
    if (!context) {
        throw new Error('useAuth must be used within AuthProvider');
    }
    return context;
};

export const AuthProvider = ({ children }) => {
    const [user, setUser] = useState(null);
    const [loading, setLoading] = useState(true);
    const [token, setToken] = useState(localStorage.getItem('token'));
    const [skipLoadUser, setSkipLoadUser] = useState(false);
    const navigate = useNavigate();

    useEffect(() => {
        if (skipLoadUser) {
            setSkipLoadUser(false);
            setLoading(false);
            return;
        }
        if (token) {
            loadUser();
        } else {
            setLoading(false);
        }
    }, [token]);

    const loadUser = async () => {
        try {
            const userData = await authService.getCurrentUser();
            setUser(userData.data.user);
        } catch (error) {
            console.error('Error loading user:', error);
            // Don't call logout() here — just clear silently to avoid redirect loop
            localStorage.removeItem('token');
            setToken(null);
            setUser(null);
        } finally {
            setLoading(false);
        }
    };

    const login = async (email, password) => {
        try {
            const response = await authService.login(email, password);
            // Backend returns { status: 'success', data: { user, token, refreshToken } }
            const responseData = response.data || response;
            const newToken = responseData.token;
            const userData = responseData.user;

            if (!newToken || !userData) {
                return { success: false, error: 'Invalid server response' };
            }

            localStorage.setItem('token', newToken);
            setUser(userData);
            setSkipLoadUser(true); // We already have user data, skip the useEffect loadUser
            setToken(newToken);

            return { success: true, user: userData };
        } catch (error) {
            return {
                success: false,
                error: error.response?.data?.message || error.message || 'Login failed'
            };
        }
    };

    const register = async (userData) => {
        try {
            const response = await authService.register(userData);
            const { token: newToken, user: newUser } = response.data;

            localStorage.setItem('token', newToken);
            setToken(newToken);
            setUser(newUser);
            setSkipLoadUser(true);

            return { success: true };
        } catch (error) {
            return {
                success: false,
                error: error.response?.data?.message || 'Registration failed'
            };
        }
    };

    const refreshUser = async () => {
        try {
            const response = await authService.getCurrentUser();
            const userData = response.data.user;
            setUser(userData);
            return userData;
        } catch (error) {
            console.error('Error refreshing user:', error);
            throw error;
        }
    };

    const logout = () => {
        localStorage.removeItem('token');
        setToken(null);
        setUser(null);
        navigate('/login');
    };

    const value = {
        user,
        loading,
        login,
        register,
        logout,
        refreshUser,
        isAuthenticated: !!user,
        userRole: user?.userType
    };

    return (
        <AuthContext.Provider value={value}>
            {children}
        </AuthContext.Provider>
    );
};
