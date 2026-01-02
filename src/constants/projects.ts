export interface Project {
  id: string;
  title: string;
  description: string;
  url: string;
  thumbnail: string;
  date: string;
}

export const PROJECTS: Project[] = [
  {
    id: "money-book",
    title: "머니북 - 간편한 가계부",
    description: "사용자가 제공한 URL의 실제 프로젝트입니다. 깔끔하고 직관적인 UI를 제공하는 가계부 애플리케이션입니다.",
    url: "https://money-book-nine.vercel.app/",
    thumbnail: "",
    date: "2025년 12월",
  },
];
