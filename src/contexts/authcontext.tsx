"use client";

import { Loader } from '@/components/ui/loader';
import axios from 'axios';
import { usePathname, useRouter } from 'next/navigation';
import React, { createContext, useEffect, useState } from 'react'
import { toast } from 'react-toastify';

interface AuthContextType {
    user: Record<string, any> | null;
    setUser: (user: Record<string, any> | null) => void;
    isAuthenticated: boolean | null;
    useLogin: (userData: Record<string, any>, redirectUri: string) => void;
    useSignup: (userData: Record<string, any>, redirectUri: string) => void;
    handleOauth: (authBy: string, state: Record<string, any>) => void;
    useLogout: () => void;
    isLoading: boolean;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider = ({ children }: { children: React.ReactNode }) => {
    const router = useRouter();
    const pathname = usePathname();
    const [user, setUser] = useState<Record<string, any> | null>(null);
    const [isAuthenticated, setIsAuthenticated] = useState<boolean | null>(null);
    const [isLoading, setIsLoading] = useState(false);

    // fetch user
    const fetchUser = async () => {
        try {
            await axios.get('/api/user/current-user')
                .then((res) => {
                    const userObj = res.data?.data;
                    setUser(userObj);
                })
        } catch (error) {

        }
    };

    // check for authentication
    useEffect(() => {
        const checkAuth = async () => {
            try {
                await axios.get('/api/user/check-auth')
                    .then(res => {
                        setIsAuthenticated(res.data.data.isAuthenticated);
                    })
            } catch (error) {
                if (axios.isAxiosError(error)) {
                    const status = error.response?.status as number;
                    if (status === 403) {
                        fetchUser();
                    }
                }

                setIsAuthenticated(false);
            }
        };
        checkAuth();
    }, [user]);

    // fetch user after authentication check
    useEffect(() => {
        if (isAuthenticated)
            fetchUser();
    }, [isAuthenticated]);

    // handle login
    const useLogin = async (userData: Record<string, any>, redirectUri: string) => {
        if (!userData) return;
        setIsLoading(true);
        try {
            await axios.post('/api/user/login', userData)
                .then((res) => {
                    // pass if all details are filled
                    const isRedirectAllowed = res.data.data.redirectToHome;
                    if (isRedirectAllowed) {
                        window.location.href = `${window.location.origin}/${redirectUri}`;
                    } else {
                        router.push(`/account/details?authBy=email&redirect=${redirectUri || '/'}`);
                    }
                });
        } catch (error) {
            if (axios.isAxiosError(error)) {
                const status = error.response?.status as number;
                if (status === 403) router.push(`/account/sessions?redirect=${redirectUri}`);
                else if (status >= 400 && status < 500) toast.error(error.response?.data.message);
            } else {
                toast.error("Login failed! Please try again");
            }
        }
        setIsLoading(false);
    };

    // handle register new
    const useSignup = async (userData: Record<string, any>, redirectUri: string) => {
        if (!userData) return;
        setIsLoading(true);
        try {
            await axios.post('/api/user/register', userData)
                .then(async (res) => {
                    const loginData = {
                        userKey: userData.email,
                        ...userData
                    }
                    await useLogin(loginData, redirectUri);
                });
        } catch (error) {
            if (axios.isAxiosError(error)) {
                const status = error.response?.status as number;
                if (status >= 400 && status < 500) toast.error(error.response?.data.message);
            } else {
                toast.error("Signup failed! Please try again");
            }
        }
        setIsLoading(false);
    };

    // handle Oauth
    const handleOauth = async (authBy: string, state: Record<string, any>) => {

        if (!state) return;
        // set device state to cookies
        setIsLoading(true);
        document.cookie = `state=${encodeURIComponent(JSON.stringify(state))}; path=/; SameSite=Lax`;

        if (authBy) {
            router.push(`/api/oauth/authenticate?source=${authBy}`);
        }
    }

    // const logout function
    const useLogout = async () => {
        setIsLoading(true);
        try {
            await axios.get('/api/user/logout')
                .then(() => {
                    window.location.href = `${window.location.origin}/auth/login`;
                })
        } catch (error) {
            if (axios.isAxiosError(error)) {
                const status = error.response?.status as number;
                if (status >= 400 && status < 500) toast.error(error.response?.data.message);
            } else {
                toast.error("Logout failed! Please try again");
            }
        }
        setIsLoading(false);
    };


    return (
        <AuthContext.Provider value={{ user, setUser, isAuthenticated, useSignup, useLogin, useLogout, isLoading, handleOauth }}>
            {pathname === '/landing'
                ? children
                : isAuthenticated === null
                    // loading state
                    ? <div className='w-screen h-screen bg-background flex flex-col items-center justify-center'>
                        <img src="/quronest-logo.png" alt="Quronest" className='w-30 h-30' />
                        <div className='text-sm mt-3 flex items-center gap-2'>
                            <Loader size={10} />
                            <span>Loading...</span>
                        </div>
                    </div>
                    : children
            }
        </AuthContext.Provider>
    )
};

export default AuthContext;