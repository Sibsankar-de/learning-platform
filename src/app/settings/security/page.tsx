"use client"

import { Button } from '@/components/ui/Button'
import { PrimaryCard } from '@/components/ui/card'
import { Input } from '@/components/ui/input'
import { Label } from '@radix-ui/react-label'
import { Eye, EyeOff, Lock } from 'lucide-react'
import React, { useState } from 'react'

const SecurityPage = () => {

    const [showCurrentPassword, setShowCurrentPassword] = useState(false)

    return (
        <PrimaryCard>
            <div>
                <h2 className="text-lg font-semibold text-[var(--foreground)]">Password & Authentication</h2>
                <p className="text-sm text-[var(--primary)] mb-6">
                    Manage your account security settings
                </p>
            </div>
            {/* Enter current password */}
            <div className="space-y-2">
                <Label htmlFor="password">Current Password</Label>
                <div className="relative mt-2">
                    <Input
                        type={"password"}
                        placeholder="Enter your current password"
                        required
                    />
                </div>
            </div>
            {/* Enter new password */}
            <div className="space-y-2">
                <Label htmlFor="password">Set New Password</Label>
                <div className="relative mt-2">
                    <Input
                        type={"password"}
                        placeholder="Enter your new password"
                        className=" h-12"
                        required
                    />
                </div>
            </div>
        </PrimaryCard>
    )
}

export default SecurityPage;
