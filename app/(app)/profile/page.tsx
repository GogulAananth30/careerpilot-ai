import type { Metadata } from "next"
import { PagePlaceholder } from "@/components/shared/page-placeholder"
import { getNavItem } from "@/lib/navigation"

export const metadata: Metadata = { title: "My Profile" }

export default function Page() {
  return <PagePlaceholder item={getNavItem("/profile")} highlights={["Academic details","Skills & projects","Career goals"]} />
}
