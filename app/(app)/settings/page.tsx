import type { Metadata } from "next"
import { PagePlaceholder } from "@/components/shared/page-placeholder"
import { getNavItem } from "@/lib/navigation"

export const metadata: Metadata = { title: "Settings" }

export default function Page() {
  return <PagePlaceholder item={getNavItem("/settings")} highlights={["Notifications","Privacy","Account preferences"]} />
}
