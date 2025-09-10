"use client"

import React from 'react'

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

export default function Sessions() {


    const loginDevices = [
        {
            deviceInfo: {
                deviceName: "Motorola edge 50 fusion",
                osName: "android",
                browserName: "chrome",
                browserVersion: "1.11",
                osVersion: "16",
                ipAddress: "192.107.48.31"
            },
            lastActive: Date.now(),
            createdAt: Date.now(),
            isCurrent: true
        },
        {
            deviceInfo: {
                deviceName: "MacBook Pro",
                osName: "macOS",
                browserName: "safari",
                browserVersion: "16.4",
                osVersion: "13.0",
                ipAddress: "192.107.48.31"
            },
            lastActive: Date.now(),
            createdAt: Date.now(),
            isCurrent: false
        }
    ];

    return (
        <React.Fragment>
            <div>
                <h2 className="text-3xl font-semibold text-[var(--foreground)]">Login Sessions</h2>
                <p className="text-sm text-[var(--primary)] mb-6">
                    List of all your active login sessions
                </p>
            </div>
            <PrimaryCard>
                <div>
                    <h2 className="text-xl text-[var(--foreground)] mb-2">You've reached the maximum number of active sessions</h2>
                    <p className="text-sm text-[var(--primary)] mb-6">
                        You're currently signed in on multiple devices. To keep things secure and continue your learning, please remove an active session
                    </p>
                </div>
                <div>
                    {loginDevices.length > 0 ? (
                        loginDevices.map((device, index) => (
                            <DeviceItem key={index} device={device} />
                        ))
                    ) : (
                        <div className="text-sm text-muted-foreground flex items-center gap-2">
                            <Smartphone className="w-4 h-4" />
                            No active sessions found
                        </div>
                    )}
                </div>
            </PrimaryCard>
        </React.Fragment>
    )
};

// define the DeviceItem component
const DeviceItem = ({ device }: { device: Record<string, any> }) => {


    // icon maps
    const iconMap: Record<string, any> = {
        windows: WindowsLogo,
        android: AndroidLogo,
        chrome: ChromeLogo,
        iOS: AppleLogo,
        macOS: AppleLogo,
        safari: SafariLogo,
        firefox: FirefoxLogo,
    };
    return (
        <div className="flex items-center justify-between p-4 border-b last:border-b-0 w-full">
            <div className="flex items-center gap-4">
                <div className='relative'>
                    <Image src={iconMap[device.deviceInfo.browserName] || BrowserLogo} alt='' className='w-14 h-14' />
                    {iconMap[device.deviceInfo.osName] && <Image src={iconMap[device.deviceInfo.osName]} alt='' className='w-8 h-8 absolute -bottom-1 -right-1' />}
                </div>
                <div>
                    <div className='flex items-center gap-2'>
                        <h3 className="font-semibold max-sm:text-md">{device.deviceInfo.deviceName}</h3>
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
                <Button variant='destructive'>
                    <span>Logout</span>
                    <LogOut size={15} />
                </Button>
            </div>
        </div>
    )
};
