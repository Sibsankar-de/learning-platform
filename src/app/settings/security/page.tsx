"use client"

import { Button } from '@/components/ui/Button'
import { PrimaryCard } from '@/components/ui/card'
import { Input } from '@/components/ui/input'
import { formatDateStr } from '@/lib/utils/formatDate'
import { Label } from '@radix-ui/react-label'
import React, { useState } from 'react'

const SecurityPage = () => {

    const loginDevices = [
        {
            deviceInfo: {
                deviceName: "Motorola edge 50 fusion",
                osName: "Android",
                browserName: "Chrome",
                browserVersion: "1.11",
                osVersion: "16",
                ipAddress: "192.107.48.31"
            },
            lastActive: Date.now(),
            createdAt: Date.now()
        }
    ]

    const [showCurrentPassword, setShowCurrentPassword] = useState(false)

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
                        />
                    </div>
                </div>
                {/* Update Changes */}
                <div className='flex justify-end items-center'>
                    <Button>
                        Update Password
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
                    {formatDateStr(loginDevices[0].createdAt).dateStr}
                </div>
            </PrimaryCard>
        </>
    )
}

export default SecurityPage;
