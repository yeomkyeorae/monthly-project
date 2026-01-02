import { PROJECTS } from "@/constants/projects";
import ProjectCard from "@/components/ProjectCard";
import { getOgInfo } from "@/lib/og";

export default async function Home() {
  // 프로젝트 데이터에 OG 정보 결합
  const projectsWithOg = await Promise.all(
    PROJECTS.map(async (project) => {
      // URL이 유효하고 thumbnail이 비어있는 경우에만 OG 정보 추출 시도
      if (project.url.startsWith("http") && !project.thumbnail) {
        const ogInfo = await getOgInfo(project.url);
        return {
          ...project,
          thumbnail: ogInfo.image || project.thumbnail,
          title: ogInfo.title || project.title,
          description: ogInfo.description || project.description,
        };
      }
      return project;
    })
  );

  return (
    <div className="w-full mx-auto flex flex-col items-center">
      <header className="mb-12 text-center">
        <h1 className="text-2xl md:text-3xl font-bold tracking-tight">
          월간 프로젝트
        </h1>
      </header>
      <div className="w-full grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10 pb-32">
        {projectsWithOg.map((project) => (
          <ProjectCard key={project.id} project={project} />
        ))}
      </div>
    </div>
  );
}
