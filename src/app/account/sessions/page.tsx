"use client"

import React, { useContext, useEffect, useState } from 'react'

import { Button } from '@/components/ui/Button'
import { formatDateStr } from '@/lib/utils/formatDate'
import AndroidLogo from "@/assets/svg/android-logo.svg"
import AppleLogo from "@/assets/svg/apple-logo.svg"
import BrowserLogo from "@/assets/svg/browser-logo.svg"
import ChromeLogo from "@/assets/svg/chrome-logo.svg"
import FirefoxLogo from "@/assets/svg/firefox-logo.svg"
import SafariLogo from "@/assets/svg/safari-logo.svg"
import WindowsLogo from "@/assets/svg/windows-logo.svg"
import Image from 'next/image'
import { LogOut, Smartphone } from 'lucide-react'
import { PrimaryCard } from '@/components/ui/card'
import axios from 'axios'
import { toast } from 'react-toastify'
import { Loader } from '@/components/ui/loader'
import { useDeviceDetails } from '@/hooks/device-details'
import { useRouter, useSearchParams } from 'next/navigation'

export default function Sessions() {
    const router = useRouter();
    // get redirect uri
    const searchParam = useSearchParams();
    const redirectUri = searchParam.get('redirect') || '';
    // current device details
    const { deviceId, deviceDetails } = useDeviceDetails();

    const [loginDevices, setLoginDevices] = useState<Record<string, any>[] | null>(null);
    // fetch sessions
    useEffect(() => {
        (async () => {
            try {
                await axios.post('/api/user/get-sessions', {})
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
    }, []);

    // handle logout from session
    const [loading, setLoading] = useState(false);
    const handleRemoveAndLogin = async (sessionDeviceId: string) => {
        if (!deviceId || !sessionDeviceId) return;
        try {
            setLoading(true);
            await axios.post('/api/user/remove-and-login', { sessionDeviceId, deviceId, deviceDetails })
                .then((res) => {
                    // pass if all details are filled
                    const isRedirectAllowed = res.data.data.isRedirectAllowed;
                    if (isRedirectAllowed) {
                        window.location.href = `${window.location.origin}/${redirectUri}`;
                    } else {
                        router.push(`/account/details?authBy=email&redirect=${redirectUri || '/'}`);
                    }
                });
        } catch (error) {
            if (axios.isAxiosError(error)) {
                const status = error.response?.status as number;
                if (status === 403) router.push('/account/sessions')
                else if (status >= 400 && status < 500) toast.error(error.response?.data.message);
            } else {
                toast.error("Login failed! Please try again");
            }
            setLoading(false);
        }
    }

    return (
        <div className='max-w-5xl'>
            <PrimaryCard>
                <div>
                    <h2 className="text-xl text-[var(--foreground)] mb-2">You've reached the maximum number of active sessions</h2>
                    <p className="text-sm text-[var(--primary)] mb-6">
                        You're currently signed in on multiple devices. To keep things secure and continue your learning, please remove an active session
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
                                    <DeviceItem key={index} device={device} onLogout={() => handleRemoveAndLogin(device?.deviceId)} isLoading={loading} />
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
        </div>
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
        <div className="flex items-center justify-between p-4 border-b last:border-b-0 w-full">
            <div className="flex items-center gap-4">
                <div className='relative'>
                    <Image src={iconMap[device.deviceInfo.osName?.toLowerCase()] || BrowserLogo} alt='' className='w-14 h-14' draggable={false} />
                    {iconMap[device.deviceInfo.osName?.toLowerCase()] &&
                        <Image src={iconMap[device.deviceInfo.browserName?.toLowerCase()]} alt='' className='w-8 h-8 absolute -bottom-1 -right-1' draggable={false} />
                    }
                </div>
                <div>
                    <div className='flex items-center gap-2'>
                        <h3 className="font-semibold max-sm:text-md">{device.deviceInfo.osName} | {device.deviceInfo.browserName}</h3>
                    </div>
                    <p className="text-sm text-muted-foreground flex items-cemter flex-wrap">
                        <span className='mr-1'>Last active:</span>
                        <span>
                            {formatDateStr(device.lastActive).dateStr}
                        </span>
                    </p>
                </div>
            </div>
            <div>
                <Button variant='destructive' onClick={onLogout} disabled={isLoading || device?.isCurrent}>
                    <span>Logout</span>
                    <LogOut size={15} />
                </Button>
            </div>
        </div>
    )
};
