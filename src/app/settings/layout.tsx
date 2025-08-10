
import { Sidebar } from "../../components/Sidebar";


export default function SettingsLayout({ children }: { children: React.ReactNode }) {

    return (
        <div className="page-container container">
            {/* Heading (scrolls away) */}
            <div className="mb-6">
                <h1 className="text-4xl mb-2">Settings</h1>
                <p className="text-md mb-6 !text-[var(--primary)]">Manage your account settings and preferences</p>
            </div>
            <div className="flex gap-6">
                {/* Sidebar */}
                <Sidebar />

                {/* Main content */}
                <div className="flex-1 p-6">{children}</div>
            </div>
        </div>
    );
}
