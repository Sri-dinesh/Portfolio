import { listBlogsAdmin } from "@/app/admin/actions/content";
import { BlogsManager } from "./blogs-manager";

export default async function BlogsAdminPage() {
  const items = await listBlogsAdmin();
  return <BlogsManager items={items} />;
}
