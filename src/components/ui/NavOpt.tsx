import React from 'react'
import { Button } from './Button'
import { usePathname } from 'next/navigation'
import clsx from 'clsx';

type NavOptProps = {
    children: React.ReactNode,
    opt: string,
    onClick?: () => void
}

export const NavOpt = ({ children, opt, onClick }: NavOptProps) => {
    const pathname = usePathname().split("/")[1];
    return (
        <Button variant='nav' className={clsx(pathname.includes(opt) && "!bg-[var(--muted)]")} onClick={onClick}>
            {children}
        </Button>
    )
}
