import { listSocialLinksAdmin } from "@/app/admin/actions/content";
import { SocialManager } from "./social-manager";

export default async function SocialAdminPage() {
  const items = await listSocialLinksAdmin();
  return <SocialManager items={items} />;
}
