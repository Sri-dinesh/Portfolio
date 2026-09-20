import { getSiteConfigAdmin } from "@/app/admin/actions/content";
import { SiteConfigManager } from "./site-config-manager";

export default async function SiteAdminPage() {
  const config = await getSiteConfigAdmin();
  return <SiteConfigManager initial={config} />;
}
