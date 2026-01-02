import Image from "next/image";
import { Project } from "@/constants/projects";

interface ProjectCardProps {
    project: Project;
}

export default function ProjectCard({ project }: ProjectCardProps) {
    return (
        <a
            href={project.url}
            target="_blank"
            rel="noopener noreferrer"
            className="group block rounded-xl overflow-hidden bg-zinc-900 border border-white/5 hover:border-white/10 transition-colors"
        >
            <div className="aspect-video relative overflow-hidden">
                <Image
                    src={project.thumbnail}
                    alt={project.title}
                    fill
                    className="object-cover"
                />
            </div>

            <div className="p-5">
                <div className="flex justify-between items-center mb-1.5">
                    <h3 className="text-base font-medium text-zinc-100">
                        {project.title}
                    </h3>
                    <span className="text-[10px] text-zinc-500 font-medium">
                        {project.date}
                    </span>
                </div>
                <p className="text-zinc-500 text-xs leading-relaxed line-clamp-2">
                    {project.description}
                </p>
            </div>
        </a>
    );
}
