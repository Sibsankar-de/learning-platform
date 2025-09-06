import React from 'react'
import { Button } from './ui/Button';
import Link from "next/link";
import { ChartColumn, FileText, Heart, LogOut, Monitor, Moon, Palette, Settings, Shield, SunDim } from 'lucide-react';
import { DropDown } from './ui/dropDown';
import clsx from 'clsx';
import { useRouter } from 'next/navigation';
import { useTheme } from 'next-themes';
import { Avatar } from './ui/avatar';

export const ProfileDropdown = ({ openState, onClose }: { openState: boolean, onClose: () => void }) => {
    const router = useRouter();
    const profileSrc = "/default-male.jpg";  // by default male png.. will have to change this later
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

    return (
        <DropDown openState={openState} onClose={onClose} className='right-2 mt-5 !p-0'>
            {/* profile */}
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
                    <span className="text-lg font-semibold text-[var(--foreground)]">Sibsankar De</span>  {/* name */}
                    <span className="text-md ">@mr_sde</span>   {/* username */}
                </div>
            </div>
            {/* other options */}
            <div >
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
                    <li className='mb-1' onClick={() => handleLinkClick("/settings")}>
                        <Button variant='secondary'>
                            <span className='text-[var(--primary)]'>
                                <Settings size={15} />
                            </span>
                            <span >Settings</span>
                        </Button>
                    </li>
                </ul>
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
                <ul className='p-0.5 border-b-1 border-[var(--secondary)]'>
                    {/* privacy policy */}
                    <li>
                        <Button variant='secondary'
                        onClick={()=>router.push("/privacy-policy")}>
                            <span className='text-[var(--primary)]'>
                                <Shield size={15} />
                            </span>
                            <span >Privacy Policy</span>
                        </Button>
                    </li>
                    {/* terms and condition */}
                    <li >
                        <Button variant='secondary'
                        onClick={()=>router.push("/termsandconditions")}>
                            <span className='text-[var(--primary)]'>
                                <FileText size={15} />
                            </span>
                            <span >Terms & Conditions</span>
                        </Button>
                    </li>
                </ul>
                <div className='hover:bg-[#ff1f1f1e]'>
                    <Button variant='none' className='text-red-600 flex items-center gap-2 pl-5'>
                        <span>
                            <LogOut size={15} />
                        </span>
                        <span>Logout</span>
                    </Button>
                </div>

            </div>
        </DropDown>
    )
}
