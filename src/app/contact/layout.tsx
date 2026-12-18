import { pageMetadata } from "@/lib/seo";
import { PARTS_STOREFRONT_ENABLED } from "@/lib/storefront-availability";
export const metadata = pageMetadata(PARTS_STOREFRONT_ENABLED ? "Contact Aaron’s Fireplace & Parts Department" : "Contact Aaron’s Fireplace Co.", "Call 417-732-9775 or contact Aaron’s Fireplace Co. for appliance selection and Springfield metro installation help.", "/contact");
export default function Layout({ children }: { children: React.ReactNode }) { return children; }
