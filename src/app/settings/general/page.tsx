"use client";

import { Avatar } from '@/components/ui/avatar';
import { Button } from '@/components/ui/Button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Camera } from 'lucide-react';
import React, { useCallback, useContext, useEffect, useState } from 'react'
import { CountryCodeSelector, getDialCodeAndCountryName } from '@/components/countryCodeSelector';
import { PrimaryCard } from '@/components/ui/card';
import { GenderSelector } from '@/components/genderSelector';
import Cropper, { Area } from 'react-easy-crop';
import { PopupBox } from '@/components/PopupBox';
import AuthContext from '@/contexts/authcontext';
import axios from 'axios';
import { toast } from 'react-toastify';
import { Loader } from '@/components/ui/loader';

const General = () => {
    const { user, setUser } = useContext(AuthContext)!;

    // State to manage form data
    const [formData, setFormData] = useState<Record<string, any>>({
        firstName: "",
        lastName: "",
        email: "",
        gender: "",
        phone: "",
        userName: "",
        countryCode: "IN"
    });
    const [previewUrl, setPreviewUrl] = useState<string | null>(null);

    // fetch and add data
    useEffect(() => {
        if (user) {
            setFormData(user);
            setPreviewUrl(user.avatar || null);
            setFormData({ ...user, gender: user.gender });
        }
    }, [user]);

    // Handle form changes
    const handleChange = (e: string, field: string) => {
        setFormData({
            ...formData,
            [field]: e
        });
    };
    // Handle form submission
    const handleSubmit = () => {
        console.log("Form submitted:", formData);
    };

    // image cropper
    const [isImageCropperOpen, setIsImageCropperOpen] = useState(false);
    const [file, setFile] = useState<File | null>(null);
    const [croppedFile, setCroppedFile] = useState<File | null>(null);
    const [fileUploadLoading, setFileUploadLoading] = useState<boolean>(false);

    // handle file upload
    useEffect(() => {
        const uploadImage = async (uploadFile: File) => {
            try {
                setFileUploadLoading(true);
                const formData = new FormData();
                formData.append('avatar', uploadFile);
                await axios.patch('/api/user/update-avatar', formData, {
                    headers: {
                        "Content-Type": "multipart/formdata"
                    }
                }).then(res => {
                    const data = res.data.data;
                    setPreviewUrl(data.avatar);
                    setUser({ ...user, avatar: data.avatar });
                    toast.success("Profile image saved");
                });

            } catch (error) {
                if (axios.isAxiosError(error)) {
                    console.log(error.response);
                    const status = error.response?.status as number;
                    if (status >= 400 && status < 500) toast.error(error.response?.data.message);
                }
            }
            setFileUploadLoading(false);
        }
        if (croppedFile) {
            if (croppedFile.size > 15728640) {
                toast.error("File size must be within 15mb");
                return;
            }
            uploadImage(croppedFile);

        }
    }, [croppedFile]);

    const [isLoading, setIsLoading] = useState(false);
    // update profile details
    const handleSaveChanges = async () => {
        if (formData.phoneNumber.length !== 10) {
            toast.error("Phone number must contain 10 digits");
            return;
        }

        try {
            setIsLoading(true);
            const payLoad = {
                ...formData,
                dialCode: getDialCodeAndCountryName(formData.countryCode).dialCode,
                countryName: getDialCodeAndCountryName(formData.countryCode).dialCode
            };
            await axios.patch('/api/user/update-user', payLoad)
                .then((res) => {
                    const data = res.data.data;
                    setUser(data);
                    toast.success("Changes saved");
                })
        } catch (error) {
            if (axios.isAxiosError(error)) {
                const status = error.response?.status as number;
                if (status >= 400 && status < 500) toast.error(error.response?.data.message);
            }
            else {
                toast.error("Failed to save changes");
            }
        }
        setIsLoading(false);
    };

    return (
        <PrimaryCard>
            <div>
                <h2 className="text-lg font-semibold text-[var(--foreground)]">Profile Information</h2>
                <p className="text-sm text-[var(--primary)] mb-6">
                    Update your personal information and profile details
                </p>
            </div>
            {/* profile image change button */}
            <div className='mb-7 flex items-center max-sm:justify-center gap-3'>
                <div className='relative w-fit h-fit'>
                    <Avatar className='w-[120px] h-[120px]' src={previewUrl} />
                    <Label
                        className="absolute -bottom-1 -right-1 w-10 h-10 bg-primary border-4 border-card rounded-full flex items-center justify-center hover:bg-primary/90 transition-all duration-200 hover:scale-110 group cursor-pointer z-1"
                    >
                        <Camera size={18} />
                        <input
                            type="file"
                            name="avatar"
                            id="avatar-image"
                            className='hidden'
                            onChange={async (e) => {
                                if (e.target.files && e.target.files.length > 0) {
                                    setFile(e.target.files[0]);
                                    setIsImageCropperOpen(true);
                                }
                            }}
                        />
                    </Label>
                    {fileUploadLoading &&
                        <div className='w-full h-full absolute top-0 left-0 bg-[#32323210] backdrop-blur-[3px] rounded-full flex items-center justify-center'>
                            <Loader stroke={5} size={40} className='border-t-[var(--primary)]' />
                        </div>
                    }
                </div>
                <div className='text-md text-[var(--primary)] max-sm:hidden'>Personalize your account with a profile picture</div>
            </div>
            <form onSubmit={handleSubmit} className="space-y-5 text-sm">
                {/* First Name & Last Name */}
                <div className="grid grid-cols-2 gap-4">
                    <div>
                        <Label htmlFor='firstName'>First Name</Label>
                        <Input
                            id="firstName"
                            name="firstName"
                            value={formData.firstName}
                            onChange={e => handleChange(e, 'firstName')}
                            placeholder="first name"
                        />
                    </div>
                    <div>
                        <Label htmlFor='lastName'>Last Name</Label>
                        <Input
                            id="lastName"
                            name="lastName"
                            value={formData.lastName}
                            onChange={e => handleChange(e, 'lastName')}
                            placeholder="last name"
                        />
                    </div>
                </div>
                {/* username */}
                <div>
                    <Label htmlFor='username'>Username</Label>
                    <Input
                        id='username'
                        name="username"
                        value={formData.userName}
                        placeholder="user_name"
                        onChange={e => handleChange(e, 'userName')}
                    />
                </div>
                {/* Email */}
                <div>
                    <Label htmlFor='Email'>Email Address</Label>
                    <Input
                        id='Email'
                        name="email"
                        type="email"
                        value={formData.email}
                        onChange={e => handleChange(e, 'email')}
                        placeholder="user@example.com"
                    />
                </div>

                {/* Gender */}
                <div className="space-y-2">
                    <Label htmlFor="gender" className="text-foreground">Gender</Label>
                    <GenderSelector gender={formData.gender} onChange={(e) => handleChange(e, "gender")} className="!h-12" />
                </div>

                {/* Phone */}
                <div>
                    <Label htmlFor='phone'>Phone Number</Label>
                    <div className='flex items-center gap-2'>
                        <CountryCodeSelector countryCode={formData.countryCode} onChange={e => setFormData({ ...formData, countryCode: e })} />
                        <Input
                            id='phone'
                            name="number"
                            value={formData.phoneNumber}
                            onChange={e => handleChange(e, 'phoneNumber')}
                            placeholder="9434XXXXXX"
                        />
                    </div>
                </div>
                {/* Save Button */}
                <div className="flex justify-end mt-6">
                    <Button
                        variant='primary'
                        className='px-4 py-3'
                        disabled={isLoading || user === null || (user && Object.keys(formData).every(e => user[e] === formData[e]))}
                        onClick={handleSaveChanges}
                    >
                        {isLoading && <Loader size={15} />}
                        {isLoading ? "Saving Changes..." : "Save Changes"}
                    </Button>
                </div>
            </form>
            <ImageCropper
                openState={isImageCropperOpen}
                onClose={() => { setIsImageCropperOpen(false); setFile(null) }}
                file={file}
                onCropComplete={blob => setCroppedFile(blob)}
            />
        </PrimaryCard>
    )
};

// Image cropper component
const ImageCropper = ({ openState, onClose, file, onCropComplete }: { openState: boolean, onClose: () => void, file: File | null, onCropComplete: (croppedFile: File | null) => void }) => {
    const [imageSrc, setImageSrc] = useState<string>('');
    const [crop, setCrop] = useState({ x: 0, y: 0 });
    const [zoom, setZoom] = useState(1);
    const [croppedAreaPixels, setCroppedAreaPixels] = useState<Area | null>(null);

    // Load the file as data URL
    useEffect(() => {
        if (!file) return;
        const reader = new FileReader();
        reader.readAsDataURL(file);
        reader.onload = () => {
            setImageSrc(reader.result as string);
        };
    }, [file]);

    const onCropDone = async () => {
        if (!croppedAreaPixels) return;
        const croppedBlob = await getCroppedImg(imageSrc, croppedAreaPixels);
        const croppedFile = new File([croppedBlob], `cropped_${file?.name}`, { type: file?.type });
        onCropComplete(croppedFile);
        onClose();
        setImageSrc('');
    };

    const onCropCompleteHandler = useCallback((_: Area, croppedPixels: Area) => {
        setCroppedAreaPixels(croppedPixels);
    }, []);

    return (
        <PopupBox openState={openState} onClose={onClose} >
            <div >
                <div className='md:w-[80vw] w-[90vw] md:h-[65svh] h-[80svh] overflow-y-auto relative mb-3'>
                    <Cropper
                        image={imageSrc}
                        crop={crop}
                        zoom={zoom}
                        aspect={1}
                        onCropChange={setCrop}
                        onZoomChange={setZoom}
                        onCropComplete={onCropCompleteHandler}
                    />
                </div>
                <div className='flex items-center justify-end gap-3'>
                    <Button variant='outline' onClick={onClose}>Cancel</Button>
                    <Button variant='primary' onClick={onCropDone}>Crop & save</Button>
                </div>
            </div>
        </PopupBox>
    )
};

// cropped image creater
async function getCroppedImg(imageSrc: string, crop: any): Promise<Blob> {
    const image = new Image();
    image.src = imageSrc;
    await new Promise((resolve) => (image.onload = resolve));

    const canvas = document.createElement('canvas');
    canvas.width = crop.width;
    canvas.height = crop.height;
    const ctx = canvas.getContext('2d')!;

    ctx.drawImage(
        image,
        crop.x,
        crop.y,
        crop.width,
        crop.height,
        0,
        0,
        crop.width,
        crop.height
    );

    return new Promise((resolve) => {
        canvas.toBlob((blob) => {
            if (blob) resolve(blob);
        }, 'image/jpeg');
    });
};

export default General;