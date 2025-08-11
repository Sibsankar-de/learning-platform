"use client";

import { Avatar } from '@/components/ui/avatar';
import { Button } from '@/components/ui/Button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Camera } from 'lucide-react';
import React, { useState } from 'react'
import countryCodes from '@/json/country-code.json';
import { CountryCodeSelector } from '@/components/countryCodeSelector';

const General = () => {

    // State to manage form data
    const [formData, setFormData] = useState({
        firstName: "",
        lastName: "",
        email: "",
        phone: "",
        userName: "",
        countryCode: "IN"
    });



    // Handle form changes
    const handleChange = (e: React.ChangeEvent<HTMLInputElement>, field: string) => {
        setFormData({
            ...formData,
            [field]: e.target.value
        });
    };
    // Handle form submission
    const handleSubmit = () => {
        console.log("Form submitted:", formData);
    };



    return (
        <div className="bg-[var(--card)] p-6 rounded-lg shadow-md w-full">

            <div>
                <h2 className="text-lg font-semibold text-[var(--foreground)]">Profile Information</h2>
                <p className="text-sm text-[var(--primary)] mb-6">
                    Update your personal information and profile details
                </p>
            </div>
            {/* profile image change button */}
            <div className='mb-7 flex items-center gap-6'>
                <div className='relative w-fit h-fit'>
                    <Avatar className='w-[120px] h-[120px]' />
                    <Label className='absolute bottom-0 right-0 bg-[var(--primary)] text-white backdrop-blur-3xl h-10 w-10 rounded-full flex justify-center items-center cursor-pointer hover:brightness-90' htmlFor='avatar-image'>
                        <Camera size={18} />
                        <input type="file" name="avatar" id="avatar-image" className='hidden' />
                    </Label>
                </div>
                <div className='text-md text-[var(--primary)]'>Personalize your account with a profile picture</div>
            </div>
            <form onSubmit={handleSubmit} className="space-y-5 text-sm">
                {/* First Name & Last Name */}
                <div className="grid grid-cols-2 gap-4">
                    <div>
                        <Label className='mb-2' htmlFor='firstName'>First Name</Label>
                        <Input
                            id="firstName"
                            name="firstName"
                            value={formData.firstName}
                            onChange={e => handleChange(e, 'firstName')}
                            placeholder="Sibsankar"
                        />
                    </div>
                    <div>
                        <Label className='mb-2' htmlFor='lastName'>Last Name</Label>
                        <Input
                            id="lastName"
                            name="lastName"
                            value={formData.lastName}
                            onChange={e => handleChange(e, 'lastName')}
                            placeholder="De"
                        />
                    </div>
                </div>
                {/* username */}
                <div>
                    <Label className='mb-2' htmlFor='username'>Username</Label>
                    <Input
                        id='username'
                        name="username"
                        value={formData.userName}
                        readOnly
                        placeholder="sibsankar_de"
                    />
                </div>
                {/* Email */}
                <div>
                    <Label className='mb-2' htmlFor='Email'>Email Address</Label>
                    <Input
                        id='Email'
                        name="email"
                        type="email"
                        value={formData.email}
                        onChange={e => handleChange(e, 'email')}
                        placeholder="user@example.com"
                    />
                </div>

                {/* Phone */}
                <div>
                    <Label className='mb-2' htmlFor='phone'>Phone Number</Label>
                    <div className='flex items-center gap-2'>
                        <CountryCodeSelector countryCode={formData.countryCode} onChange={e => setFormData({ ...formData, countryCode: e })} />
                        <Input
                            id='phone'
                            name="phone"
                            type="number"
                            value={formData.phone}
                            onChange={e => handleChange(e, 'phone')}
                            placeholder="+91 9434XXXXXX"
                        />
                    </div>
                </div>
                {/* Save Button */}
                <div className="flex justify-end mt-6">
                    <Button
                        variant='primary'>
                        Save Changes
                    </Button>
                </div>
            </form>
        </div>
    )
}

export default General;