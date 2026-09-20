import { listTimelineAdmin } from "@/app/admin/actions/content";
import { TimelineManager } from "./timeline-manager";

export default async function ExperienceAdminPage() {
  const items = await listTimelineAdmin();
  return <TimelineManager items={items} />;
}
