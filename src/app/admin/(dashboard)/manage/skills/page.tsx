import { listSkillsAdmin } from "@/app/admin/actions/content";
import { SkillsManager } from "./skills-manager";

export default async function SkillsAdminPage() {
  const items = await listSkillsAdmin();
  return <SkillsManager items={items} />;
}
