"use client"

import { Button } from '@/components/ui/Button'
import { PrimaryCard } from '@/components/ui/card'
import { Input } from '@/components/ui/input'
import { formatDateStr } from '@/lib/utils/formatDate'
import { Label } from '@radix-ui/react-label'
import { ChevronRight, Chrome, LogOut, Smartphone } from 'lucide-react'
import React, { useContext, useEffect, useState } from 'react'
import AndroidLogo from "@/assets/svg/android-logo.svg"
import AppleLogo from "@/assets/svg/apple-logo.svg"
import BrowserLogo from "@/assets/svg/browser-logo.svg"
import ChromeLogo from "@/assets/svg/chrome-logo.svg"
import FirefoxLogo from "@/assets/svg/firefox-logo.svg"
import SafariLogo from "@/assets/svg/safari-logo.svg"
import WindowsLogo from "@/assets/svg/windows-logo.svg"
import Image from 'next/image'
import { toast } from 'react-toastify'
import axios from 'axios'
import { Loader } from '@/components/ui/loader'
import AuthContext from '@/contexts/authcontext'
import { useRouter } from 'next/navigation'


const SecurityPage = () => {
    const router = useRouter();
    const { user } = useContext(AuthContext)!;
    // form data
    const [formData, setFormData] = useState({
        currentPassword: '',
        newPassword: '',
        confirmNewPassword: ''
    });

    const [isLoading, setIsLoading] = useState(false);
    // handle update password
    const handleUpdatePassword = async () => {
        // validate 
        if (formData.newPassword !== formData.confirmNewPassword) {
            toast.error("New password and confirm new password do not match");
            return;
        } else if (formData.newPassword.length < 8) {
            toast.error("New password must be at least 8 characters long");
            return;
        };

        // submit to api
        try {
            setIsLoading(true);
            await axios.patch('/api/user/update-password', formData)
                .then(() => {
                    // clear form
                    setFormData({
                        currentPassword: '',
                        newPassword: '',
                        confirmNewPassword: ''
                    });
                    toast.success("Password updated successfully");
                })
        } catch (error) {
            if (axios.isAxiosError(error)) {
                console.log(error.response);
                const status = error.response?.status as number;
                if (status >= 400 && status < 500) toast.error(error.response?.data.message);
            }
        };

        setIsLoading(false);

    };

    // fetch login devices
    const [loginDevices, setLoginDevices] = useState<Record<string, any>[] | null>(null);
    // fetch sessions
    useEffect(() => {
        (async () => {
            if (!user) return;
            try {
                await axios.post('/api/user/get-sessions', { userId: user?._id })
                    .then(res => {
                        const sessions = res.data?.data;
                        setLoginDevices(sessions);
                    })
            } catch (error) {
                if (axios.isAxiosError(error)) {
                    const status = error.response?.status as number;
                    toast.error(error.response?.data.message);
                } else {
                    toast.error("Sessions fetch failed! Please try again");
                }
            }
        })();
    }, [user]);

    // handle remove session
    const [loading, setLoading] = useState(false);
    const handleRemoveSession = async (deviceId: string) => {
        if (!deviceId) return;
        try {
            setLoading(true);
            await axios.patch('/api/user/remove-session', { deviceId })
                .then((res) => {
                    // remove device from state
                    setLoginDevices((prev) => prev?.filter((device) => device.deviceId !== deviceId) || null);
                    toast.success(res.data?.message);
                });
        } catch (error) {
            if (axios.isAxiosError(error)) {
                const status = error.response?.status as number;
                if (status >= 400 && status < 500) toast.error(error.response?.data.message);
            } else {
                toast.error("Failed to logout! Please try again");
            }
        }
        setLoading(false);
    }


    return (
        <>
            <PrimaryCard className='mb-6'>
                <div>
                    <h2 className="text-lg font-semibold text-[var(--foreground)]">Password & Authentication</h2>
                    <p className="text-sm text-[var(--primary)] mb-6">
                        Manage your account security settings
                    </p>
                </div>
                {/* Enter current password */}
                <div className="space-y-2">
                    <Label htmlFor="password">Current Password</Label>
                    <div className="relative my-2">
                        <Input
                            type={"password"}
                            placeholder="Enter your current password"
                            required
                            onChange={(e) => setFormData({ ...formData, currentPassword: e })}
                            value={formData.currentPassword}
                        />
                    </div>
                </div>
                {/* Enter new password */}
                <div className="space-y-2">
                    <Label htmlFor="password" className="mb-2">Set New Password</Label>
                    <div className="relative my-2">
                        <Input
                            type={"password"}
                            placeholder="Enter your new password"
                            className=" h-12"
                            required
                            onChange={(e) => setFormData({ ...formData, newPassword: e })}
                            value={formData.newPassword}
                        />
                    </div>
                </div>
                {/* Confirm new password */}
                <div className="space-y-2">
                    <Label htmlFor="password" className="mb-2">Confirm New Password</Label>
                    <div className="relative mt-2 mb-4">
                        <Input
                            type={"password"}
                            placeholder="Confirm your new password"
                            className=" h-12"
                            required
                            onChange={(e) => setFormData({ ...formData, confirmNewPassword: e })}
                            value={formData.confirmNewPassword}
                        />
                    </div>
                </div>
                {/* Update Changes */}
                <div className='flex flex-wrap justify-between items-center'>
                    <Button variant='outline' className='text-blue-400' onClick={() => router.push('/account/reset-password')}>
                        <span>Forget password</span>
                        <ChevronRight size={15} />
                    </Button>
                    <Button
                        disabled={Object.keys(formData).some((e) => formData[e as keyof typeof formData] === "") || isLoading || formData.confirmNewPassword !== formData.newPassword}
                        onClick={handleUpdatePassword}
                    >
                        {isLoading && <Loader size={15} />}
                        {isLoading ? "Updating..." : "Update Password"}
                    </Button>
                </div>
            </PrimaryCard>
            <PrimaryCard>
                <div>
                    <h2 className="text-lg font-semibold text-[var(--foreground)]">Login Sessions</h2>
                    <p className="text-sm text-[var(--primary)] mb-6">
                        Manage your active login sessions
                    </p>
                </div>
                <div>
                    {!loginDevices &&
                        <div className='flex items-center justify-center gap-3'>
                            <Loader />
                            <span>Fetching sessions</span>
                        </div>
                    }
                    {loginDevices && (
                        loginDevices?.length > 0
                            ? (
                                loginDevices.map((device, index) => (
                                    <DeviceItem key={index} device={device} onLogout={() => handleRemoveSession(device?.deviceId)} isLoading={loading} />
                                ))
                            )
                            : (
                                <div className="text-sm text-muted-foreground flex items-center gap-2 justify-center">
                                    <Smartphone className="w-4 h-4" />
                                    No active sessions found!
                                </div>
                            )
                    )}
                </div>
            </PrimaryCard>
        </>
    )
};

// define the DeviceItem component
const DeviceItem = ({ device, onLogout, isLoading }: { device: Record<string, any>, onLogout: () => void, isLoading: boolean }) => {


    // icon maps
    const iconMap: Record<string, any> = {
        windows: WindowsLogo,
        android: AndroidLogo,
        chrome: ChromeLogo,
        'mobile chrome': ChromeLogo,
        iOS: AppleLogo,
        macOS: AppleLogo,
        safari: SafariLogo,
        firefox: FirefoxLogo,
    };

    return (
        <div className="flex items-center justify-between p-4 border-b last:border-b-0">
            <div className="flex items-center gap-4">
                <div className='relative'>
                    <Image src={iconMap[device.deviceInfo.osName?.toLowerCase()] || BrowserLogo} alt='' className='w-14 h-14' draggable={false} />
                    {iconMap[device.deviceInfo.osName?.toLowerCase()] &&
                        <Image src={iconMap[device.deviceInfo.browserName?.toLowerCase()] || BrowserLogo} alt='' className='w-8 h-8 absolute -bottom-1 -right-1' draggable={false} />
                    }
                </div>
                <div>
                    <div className='flex items-center gap-2'>
                        <h3 className="font-semibold max-sm:text-md">{device.deviceInfo.osName} | {device.deviceInfo.browserName}</h3>
                    </div>
                    <p className="text-sm text-muted-foreground">
                        Last active: {formatDateStr(device.lastActive).dateStr}
                    </p>
                </div>
            </div>
            <div>
                {device.isCurrent
                    ? <p className='py-1 px-2 border-1 border-green-600 rounded-xl text-xs text-green-600'>Current</p>
                    : <Button variant='destructive' disabled={isLoading || device?.isCurrent} onClick={onLogout}>
                        <span>Logout</span>
                        <LogOut size={15} />
                    </Button>
                }
            </div>
        </div>
    )
};

export default SecurityPage;
