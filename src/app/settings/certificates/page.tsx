"use client"
import { Button } from '@/components/ui/Button';
import { PrimaryCard } from '@/components/ui/card'
import { Input } from '@/components/ui/input';
import { Label } from '@radix-ui/react-label';
import { Award, CalendarDays, Download, FileBadge2, Github, Linkedin, Share } from 'lucide-react';
import React from 'react'

const CertificatePage = () => {

    const certificates = [
        {
            title: "Full Stack Web Development",
            issueDate: "2023-10-01",
            url: "https://example.com/certificate1"
        },
        {
            title: "Game Development with Unity",
            issueDate: "2024-12-05",
            url: "https://example.com/certificate1"
        },
        {
            title: "Data Science with Python",
            issueDate: "2025-05-10",
            url: "https://example.com/certificate1"
        }
    ];

    return (
        <div>
            <PrimaryCard className='mb-4'>
                <div className=' mb-8'>
                    <h2 className="text-lg font-semibold text-[var(--foreground)]">Your Certificates</h2>
                    <p className="text-sm text-[var(--primary)]">
                        Manage and share your earned certificates
                    </p>
                </div>
                <div>
                    {certificates.length > 0 ? (
                        certificates.map((certificate, index) => (
                            <CertificateItem key={index} certificate={certificate} />
                        ))
                    ) : (
                        <div className="text-sm text-muted-foreground flex items-center gap-2">
                            <Award className="w-4 h-4" />
                            No Certificates earned yet
                        </div>
                    )}
                </div>
            </PrimaryCard>

            {/* // Github and LinkedIn profiles */}

            <PrimaryCard>
                <div className="space-y-2">
                    <Label htmlFor="gitProfile" >GitHub Profile</Label>
                    <div className='relative my-2'>
                        <Github strokeWidth={1.25} className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-muted-foreground z-1" />
                        <Input
                            id='gitProfile'
                            placeholder="Add ypur GitHub link"
                            placeHolderClass='ml-10'
                            className='pl-10'
                        />
                    </div>
                </div>
                <div className="space-y-2 mb-4">
                    <Label htmlFor="linkedInProfile">LinkedIn Profile</Label>
                    <div className="relative my-2">
                        <Linkedin strokeWidth={1.25} className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-muted-foreground z-1" />
                        <Input
                            id='linkedInProfile'
                            placeholder="Add ypur LinkedIn link"
                            placeHolderClass='ml-10'
                            className='pl-10'
                        />
                    </div>
                </div>
                {/* save Changes */}
                <div className='flex justify-end items-center'>
                    <Button>
                        Save changes
                    </Button>
                </div>
            </PrimaryCard>
        </div>

    )
}

const CertificateItem = ({ certificate }: { certificate: Record<string, any> }) => {
    return (
        <div className='flex items-center p-4 border-2 border-[var(--secondary)] rounded-lg mb-4 gap-4'>
            {/* certificate info */}
            <div className='text-[var(--primary)]'>
                <Award size={36} strokeWidth={1.25} />
            </div>
            <div className='flex items-center gap-4 justify-between w-full max-sm:flex-col max-sm:items-start'>
                <div>
                    <h3 className='text-md font-semibold mb-0.75'>
                        {certificate.title}
                    </h3>
                    <div className='text-sm text-[var(--primary)] font-semibold flex items-center gap-1'>Issued On: <span><CalendarDays size={15} /></span> {certificate.issueDate}</div>
                </div>
                {/* Download and Share Options */}
                <div className='flex items-center gap-2 text-sm'>
                    <div>
                        <Button variant="outline" className='!border-2'>
                            <span>
                                <Download size={17} />
                            </span>
                            <span>Download</span>
                        </Button>
                    </div>
                    <div>
                        <Button variant="outline" className='!border-2'>
                            <span>
                                <Share size={17} />
                            </span>
                            <span>Share</span>
                        </Button>
                    </div>
                </div>
            </div>
        </div>
    )
}

export default CertificatePage;