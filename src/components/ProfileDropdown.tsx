"use client";

import React, { useContext } from 'react'
import { Button } from './ui/Button';
import Link from "next/link";
import { ChartColumn, FileText, Heart, LogOut, Monitor, Moon, Palette, Settings, Shield, SunDim } from 'lucide-react';
import { DropDown } from './ui/dropDown';
import clsx from 'clsx';
import { usePathname, useRouter } from 'next/navigation';
import { useTheme } from 'next-themes';
import { Avatar } from './ui/avatar';
import AuthContext from '@/contexts/authcontext';
import { AuthenticatedContainer } from './ui/authenticated-container';

export const ProfileDropdown = ({ openState, onClose }: { openState: boolean, onClose: () => void }) => {
    const router = useRouter();
    const pathname = usePathname();

    // auth contexts
    const { isAuthenticated, user } = useContext(AuthContext)!;

    const handleLinkClick = (path: string) => {
        router.push(path);
        onClose();
    }

    // theme options
    const themeOptions = [
        { id: 'theme-1', key: "light", label: 'Light', icon: <SunDim size={15} /> },
        { id: 'theme-2', key: "dark", label: 'Dark', icon: <Moon size={15} /> },
        { id: 'theme-3', key: "system", label: 'System', icon: <Monitor size={15} /> },
    ];
    // handle theme change
    const { theme, setTheme } = useTheme();

    const handleThemeChange = (event: React.ChangeEvent<HTMLInputElement>) => {
        setTheme(event.target.value);
    };

    // handle logout
    const { useLogout, isLoading } = useContext(AuthContext)!;
    const handleLogout = () => {
        useLogout();
    }

    return (
        <DropDown openState={openState} onClose={onClose} className='right-2 mt-5 !p-0 overflow-hidden'>
            {/* sign in button  */}
            {!isAuthenticated &&
                <div
                    className={clsx(`flex items-center  hover:bg-[var(--drop)] rounded-md transition-all duration-200 cursor-pointer p-2 gap-4 bg-[var(--primary-transparent)] m-2`)}
                    onClick={() => handleLinkClick(`/auth/login?redirect=${pathname}`)}
                >
                    <div>
                        <Button
                            className=" rounded-full overflow-hidden"
                            variant="nav"
                        >
                            <Avatar className="h-12 w-12" />
                        </Button>
                    </div>
                    <span className="text-lg font-semibold text-[var(--foreground)]">Sign up</span>  {/* name */}
                </div>
            }
            {/* profile */}
            <AuthenticatedContainer>
                <div
                    className={clsx(`flex items-center  hover:bg-[var(--drop)] rounded-md rounded-b-none transition-all duration-200 cursor-pointer p-4 border-b-1 border-[var(--secondary)] `)}
                    onClick={() => handleLinkClick("/profile")}
                >
                    <div>
                        <Button
                            className=" rounded-full overflow-hidden"
                            variant="nav"
                        >
                            <Avatar className="h-12 w-12" />
                        </Button>
                    </div>
                    <div className="flex flex-col items-start justify-center ml-3 text-[var(--primary)]">
                        <span className="text-lg font-semibold text-[var(--foreground)]">{user?.fullName}</span>  {/* name */}
                        <span className="text-md ">@{user?.userName}</span>   {/* username */}
                    </div>
                </div>
            </AuthenticatedContainer>
            {/* other options */}
            <div >
                <AuthenticatedContainer>
                    <ul className='mt-2'>
                        {/* insights */}
                        <li className='mb-1' onClick={() => handleLinkClick("/insights")}>
                            <Button variant='secondary'>
                                <span className='text-[var(--primary)]'>
                                    <ChartColumn size={15} />
                                </span>
                                <span >Insights</span>
                            </Button>
                        </li>
                        {/* favourites */}
                        <li className='mb-1' onClick={() => handleLinkClick("/saved")}>
                            <Button variant='secondary'>
                                <span className='text-[var(--primary)]'>
                                    <Heart size={15} />
                                </span>
                                <span >Saved</span>
                            </Button>
                        </li>
                        {/* settings */}
                        <li className='mb-1' onClick={() => handleLinkClick(window.innerWidth > 768 ? "/settings/general" : "/settings")}>
                            <Button variant='secondary'>
                                <span className='text-[var(--primary)]'>
                                    <Settings size={15} />
                                </span>
                                <span >Settings</span>
                            </Button>
                        </li>
                    </ul>
                </AuthenticatedContainer>
                {/* Theme */}
                <div className='border-[var(--secondary)] border-b-1 border-t-1 p-2'>
                    <div className='flex items-center gap-2 pl-2 mb-2'>
                        <span className='text-[var(--primary)]'>
                            <Palette size={15} />
                        </span>
                        <span >Theme</span>
                    </div>
                    <ul className='bg-[var(--background)] rounded-md p-2 grid grid-cols-3 w-full gap-2 '>
                        {
                            themeOptions.map((option) => (
                                <li key={option.id} >
                                    <label htmlFor={option.id} className={clsx('flex items-center justify-center gap-2 cursor-pointer text-[var(--primary)] hover:bg-[var(--card)] hover:text-[var(--foreground)] transition-all duration-200 rounded-md p-1', (theme && theme === option.key) && '!bg-[var(--primary)] !text-white')}>
                                        <span>{option.icon}</span>
                                        <span className='text-sm'>{option.label}</span>
                                    </label>
                                    <input type="radio" name="theme" id={option.id} className='hidden' value={option.key} onChange={handleThemeChange} />
                                </li>
                            ))
                        }
                    </ul>
                </div>
                <ul className='p-0.5 border-b-1 border-[var(--secondary)] last:border-b-0'>
                    {/* privacy policy */}
                    <li>
                        <Button variant='secondary'
                            onClick={() => router.push("/privacy-policy")}>
                            <span className='text-[var(--primary)]'>
                                <Shield size={15} />
                            </span>
                            <span >Privacy Policy</span>
                        </Button>
                    </li>
                    {/* terms and condition */}
                    <li >
                        <Button variant='secondary'
                            onClick={() => router.push("/termsandconditions")}>
                            <span className='text-[var(--primary)]'>
                                <FileText size={15} />
                            </span>
                            <span >Terms & Conditions</span>
                        </Button>
                    </li>
                </ul>
                <AuthenticatedContainer>
                    <div className='hover:bg-[#ff1f1f1e]'>
                        <Button variant='none' className='text-red-600 flex items-center gap-2 pl-5 w-full' disabled={isLoading} onClick={handleLogout}>
                            <span>
                                <LogOut size={15} />
                            </span>
                            <span>{isLoading ? 'Logging out...' : 'Logout'}</span>
                        </Button>
                    </div>
                </AuthenticatedContainer>
            </div>
        </DropDown>
    )
}
