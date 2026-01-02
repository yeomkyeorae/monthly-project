"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

const NAV_ITEMS = [
    { name: "프로젝트", path: "/" },
    { name: "프로필", path: "/profile" },
];

export default function Header() {
    const pathname = usePathname();

    return (
        <header className="sticky top-0 left-0 right-0 z-50 bg-black/80 backdrop-blur-md border-b border-white/10 h-16">
            <div className="w-full mx-auto px-6 h-16 flex items-center justify-center">
                <nav className="flex items-center gap-12">
                    {NAV_ITEMS.map((item) => {
                        const isActive = pathname === item.path;
                        return (
                            <Link
                                key={item.path}
                                href={item.path}
                                className={`text-sm tracking-tight transition-colors py-2 relative ${isActive ? "text-white font-medium" : "text-zinc-500 hover:text-zinc-300"
                                    }`}
                            >
                                {item.name}
                                {isActive && (
                                    <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-white rounded-full" />
                                )}
                            </Link>
                        );
                    })}
                </nav>
            </div>
        </header>
    );
}
