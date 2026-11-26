import log from "@/src/utils/logger";
import React from 'react';
import { Navigate, useLocation } from 'react-router-dom';
import { User, UserType } from '../../../types';

import { useAuth } from '../../context/AuthContext';

interface AuthGuardProps {
    children: React.ReactNode;
    allowedUserTypes?: UserType[];
}

const CrossPortalRedirect: React.FC<{ url: string; label: string }> = ({ url, label }) => {
    React.useEffect(() => {
        window.location.replace(url);
    }, [url]);
    return (
        <div className="flex items-center justify-center h-screen bg-slate-50 text-sm font-medium text-slate-600">
            Redirecting to {label}...
        </div>
    );
};

const AuthGuard: React.FC<AuthGuardProps> = ({ children, allowedUserTypes }) => {
    const { user, loading } = useAuth();
    const location = useLocation();
    const appTarget = (import.meta as any).env?.VITE_APP_TARGET;

    log.log(`AuthGuard [${location.pathname}]: user=${user?.name} (${user?.type}), loading=${loading}`);

    if (loading) {
        return (
            <div className="flex items-center justify-center h-screen bg-slate-50">
                <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
            </div>
        );
    }

    const isPublicOrGuest = !user || user.type === UserType.PUBLIC || (user as any).roleId === 'guest';

    if (isPublicOrGuest) {
        const isPathAdmin = location.pathname.startsWith('/admin') || appTarget === 'admin';
        const baseLogin = appTarget === 'admin' ? '/' : (isPathAdmin ? '/admin/login' : '/login');
        const currentPath = location.pathname + location.search;
        const loginUrl = currentPath && currentPath !== '/' && currentPath !== '/login' && currentPath !== '/admin/login' && currentPath !== '/employee/login'
            ? `${baseLogin}?redirect=${encodeURIComponent(currentPath)}`
            : baseLogin;
        console.warn(`AuthGuard: Guest or unauthenticated user on protected path ${location.pathname}. Redirecting to ${loginUrl}`);
        return <Navigate to={loginUrl} state={{ from: location }} replace />;
    }

    if (allowedUserTypes && !allowedUserTypes.includes(user.type as UserType)) {
        if (user.type === UserType.ADMIN) {
            if (appTarget === 'employee' || !appTarget) {
                return <CrossPortalRedirect url="https://admin.udfonline.in/dashboard" label="Admin Portal" />;
            }
            return <Navigate to="/dashboard" replace />;
        }
        if (user.type === UserType.EMPLOYEE) {
            if (appTarget === 'admin') {
                return <CrossPortalRedirect url="https://employee.udfonline.in/dashboard" label="Employee Portal" />;
            }
            return <Navigate to="/employee/dashboard" replace />;
        }
        return <Navigate to="/" replace />;
    }

    log.log(`AuthGuard: Access granted for ${user.name} to ${location.pathname}`);
    return <>{children}</>;
};

export default AuthGuard;
