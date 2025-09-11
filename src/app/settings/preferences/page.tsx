"use client";

import { ToggleButton } from '@/components/ui/toggle-Button';
import React, { useContext, useEffect, useState } from 'react';
import languageCodes from '@/json/language-code.json';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { cn } from '@/components/ui/utils';
import { PrimaryCard } from '@/components/ui/card';
import { useTheme } from 'next-themes';
import AuthContext from '@/contexts/authcontext';
import axios from 'axios';
import { toast } from 'react-toastify';

const preferencesPage = () => {

    const { user } = useContext(AuthContext)!;
    const myTutors = [
        { key: "ryan", gender: "male", label: "Ryan" },
        { key: "jenny", gender: "female", label: "Jenny" }
    ]

    // State for different toggles
    const [emailNotifications, setEmailNotifications] = useState(true);
    const [pushNotifications, setPushNotifications] = useState(true);
    const [darkMode, setDarkMode] = useState(true);
    const [autoPlay, setAutoPlay] = useState(true);
    const [tutor, setTutor] = useState("Raffy");

    // handle theme change
    const { theme, setTheme } = useTheme();

    useEffect(() => {
        if (darkMode) {
            setTheme("dark");
        }
        else {
            setTheme("light");
        }
    }, [darkMode]);

    // State to manage Language data
    const [languageData, setLanguageData] = useState({
        language_name: "",
        language_code: "en-IN" // by default
    });

    // fetch user data
    useEffect(() => {
        if (user) {
            setEmailNotifications(user.notificationOptions.emailNotifications);
            setAutoPlay(user.preferences.autoPlay);
            setLanguageData(user.preferences.audioLanguage);
            setTutor(user.preferences.tutor);
        }
    }, []);

    // // update changes
    useEffect(() => {
        const handleUpdate = async () => {
            try {
                const payload = {
                    emailNotifications,
                    autoPlay,
                    audioLanguage: languageData
                }
                await axios.patch('/api/user/update-preferences', payload);
            } catch (error) {
                toast.error("Failed to update changes");
            }
        };

        if (user && (user.preferences.autoPlay !== autoPlay || user.notificationOptions.emailNotifications !== emailNotifications || user.preferences.audioLanguage.language_code !== languageData.language_code)) {
            handleUpdate();
        }
    }, [emailNotifications, autoPlay, languageData]);


    return (
        <div >
            {/* lecture preferences */}
            <PrimaryCard className='mb-6'>
                <div className=' mb-8'>
                    <h2 className="text-lg font-semibold text-[var(--foreground)]">Lecture Preferences</h2>
                    <p className="text-sm text-[var(--primary)]">
                        Customize your learning experience
                    </p>
                </div>
                {/* preferred audio language */}
                <div className='flex flex-col justify-center mb-4'>
                    <div>
                        <h6 className="font-semibold text-[var(--foreground)] mb-2">Preferred Audio Language</h6>
                    </div>
                    <div>
                        <Select
                            value={languageData.language_code}
                            onValueChange={e => {
                                const name = languageCodes.find(lang => lang.code === e)?.name;
                                if (name)
                                    setLanguageData({ language_name: name, language_code: e })
                            }}
                        >
                            <SelectTrigger className={cn(" border-2 w-full !h-12",)}>
                                <SelectValue className='!bg-[var(--primary)]'>
                                    {(() => {
                                        const selectedLanguage = languageCodes.find(c => c.code === languageData.language_code);
                                        return selectedLanguage ? (
                                            <div className="flex items-center gap-2">
                                                {/* <span className="text-base">{selectedLanguage.code}</span> */}
                                                <span className="text-sm">{selectedLanguage.name}</span>
                                            </div>
                                        ) : null;
                                    })()}
                                </SelectValue>
                            </SelectTrigger>
                            <SelectContent>
                                {languageCodes.map((language) => (
                                    <SelectItem key={language.code} value={language.code}>
                                        <div className="flex items-center gap-3">
                                            <span className="text-base">{language.code}</span>
                                            <span className="text-sm text-muted-foreground">{language.name}</span>
                                        </div>
                                    </SelectItem>
                                ))}
                            </SelectContent>
                        </Select>
                    </div>
                </div>

                {/* preferred tutor */}
                <div className='flex items-center justify-between'>
                    <div>
                        <h6 className="font-semibold text-[var(--foreground)]">My Tutors</h6>
                        <p className="text-sm text-[var(--primary)] mb-4">
                            Choose your preferred tutor for guidance.
                        </p>
                    </div>
                    <div className='flex gap-4 items-center'>
                        {myTutors.map((teach) => {
                            const selected = tutor === teach.label;
                            return (
                                <label
                                    key={teach.key}
                                    className={cn(
                                        "flex items-center cursor-pointer gap-2 px-10 py-1 rounded-full border transition-colors",
                                        selected
                                            ? "bg-primary text-white border-[var(--secondary)] "
                                            : "bg-transparent text-[var(--primary)] border-[var(--secondary)]"
                                    )}
                                >
                                    <input
                                        type="radio"
                                        name="tutor"
                                        value={teach.label}
                                        checked={selected}
                                        onChange={() => setTutor(teach.label)}
                                        className="hidden"
                                    />
                                    <span>{teach.label} - {teach.key}</span>
                                </label>
                            );
                        })}
                    </div>
                </div>

                {/* autoplay videos */}
                <div className='flex items-center justify-between'>
                    <div>
                        <h6 className="font-semibold text-[var(--foreground)]">Autoplay Videos</h6>
                        <p className="text-sm text-[var(--primary)] mb-4">
                            Automatically play next video in sequence
                        </p>
                    </div>
                    <div>
                        <ToggleButton checked={autoPlay} onChange={(checked) => setAutoPlay(checked)} />
                    </div>
                </div>
                {/* dark mode */}
                <div className='flex items-center justify-between'>
                    <div>
                        <h6 className="font-semibold text-[var(--foreground)]">Dark Mode</h6>
                        <p className="text-sm text-[var(--primary)] ">
                            Use dark theme for better viewing
                        </p>
                    </div>
                    <div>
                        <ToggleButton checked={darkMode} onChange={(checked) => setDarkMode(checked)} />
                    </div>
                </div>
            </PrimaryCard>
            {/* Notification preferences */}
            <PrimaryCard >
                <div className='mb-8'>
                    <h2 className="text-lg font-semibold text-[var(--foreground)]">Notification Preferences</h2>
                    <p className="text-sm text-[var(--primary)] ">
                        Choose what notifications you want to recieve
                    </p>
                </div>
                {/* Email notifications */}
                <div className='flex items-center justify-between'>
                    <div>
                        <h6 className="font-semibold text-[var(--foreground)]">Email Notifications</h6>
                        <p className="text-sm text-[var(--primary)] mb-4">
                            Recieve updates via email
                        </p>
                    </div>
                    <div>
                        <ToggleButton checked={emailNotifications} onChange={(checked) => setEmailNotifications(checked)} />
                    </div>
                </div>
                {/* push notifications */}
                <div className='flex items-center justify-between'>
                    <div>
                        <h6 className="font-semibold text-[var(--foreground)]">Push Notifications</h6>
                        <p className="text-sm text-[var(--primary)] ">
                            Get notified about important updates
                        </p>
                    </div>
                    <div>
                        <ToggleButton checked={pushNotifications} onChange={(checked) => setPushNotifications(checked)} />
                    </div>
                </div>
            </PrimaryCard>
        </div>
    )
}

export default preferencesPage;