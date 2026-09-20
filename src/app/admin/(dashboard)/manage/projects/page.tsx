import { listProjectsAdmin } from "@/app/admin/actions/content";
import { ProjectsManager } from "./projects-manager";

export default async function ProjectsAdminPage() {
  const items = await listProjectsAdmin();
  return <ProjectsManager items={items} />;
}
