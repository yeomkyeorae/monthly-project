"use client";

import Image from "next/image";
import { Mail, Github, Briefcase, Heart } from "lucide-react";

export default function ProfilePage() {
    const profile = {
        name: "홍길동",
        email: "tingy@example.com",
        github: "https://github.com/yourusername",
        avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=Felix",
        experience: [
            { role: "프론트엔드 개발자", period: "2022 - 현재", company: "테크 솔루션즈" },
            { role: "주니어 웹 개발자", period: "2020 - 2022", company: "크리에이티브 에이전시" },
        ],
        hobbies: ["사진 촬영", "등산", "게임 개발", "요리"],
    };

    return (
        <div className="max-w-4xl mx-auto py-12 px-4 flex flex-col items-center">
            {/* 프로필 상단 영역 */}
            <div className="flex flex-col items-center gap-8 mb-24 text-center">
                <div className="relative w-36 h-36 rounded-full overflow-hidden bg-zinc-900 border border-white/10">
                    <Image
                        src={profile.avatar}
                        alt={profile.name}
                        fill
                        className="object-cover"
                    />
                </div>

                <div>
                    <h1 className="text-4xl font-bold mb-4">{profile.name}</h1>
                    <div className="flex flex-col gap-2 text-zinc-500">
                        <a href={`mailto:${profile.email}`} className="flex items-center justify-center gap-2 hover:text-white transition-colors">
                            <Mail size={16} /> {profile.email}
                        </a>
                        <a href={profile.github} target="_blank" rel="noopener noreferrer" className="flex items-center justify-center gap-2 hover:text-white transition-colors">
                            <Github size={16} /> GitHub 프로필
                        </a>
                    </div>
                </div>
            </div>

            {/* 하단 섹션 영역 */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-20 w-full mb-32 max-w-3xl">
                <section className="flex flex-col items-center text-center">
                    <div className="flex items-center justify-center gap-2 mb-8 text-zinc-400">
                        <Briefcase size={20} />
                        <h2 className="text-xl font-semibold text-white">경력사항</h2>
                    </div>
                    <div className="space-y-10 w-full flex flex-col items-center">
                        {profile.experience.map((exp, index) => (
                            <div key={index} className="flex flex-col items-center">
                                <h3 className="text-lg font-medium text-white">{exp.role}</h3>
                                <p className="text-zinc-500 text-sm mb-1">{exp.company}</p>
                                <p className="text-zinc-600 text-xs">{exp.period}</p>
                            </div>
                        ))}
                    </div>
                </section>

                <section className="flex flex-col items-center text-center">
                    <div className="flex items-center justify-center gap-2 mb-8 text-zinc-400">
                        <Heart size={20} />
                        <h2 className="text-xl font-semibold text-white">취미 및 관심사</h2>
                    </div>
                    <div className="flex flex-wrap justify-center gap-3">
                        {profile.hobbies.map((hobby) => (
                            <span
                                key={hobby}
                                className="bg-zinc-950 border border-white/5 py-2 px-4 rounded-xl text-zinc-400 text-sm hover:border-white/10 transition-colors"
                            >
                                {hobby}
                            </span>
                        ))}
                    </div>
                </section>
            </div>
        </div>
    );
}
