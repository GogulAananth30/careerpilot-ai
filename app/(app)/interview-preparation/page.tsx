import type { Metadata } from "next"
import { PagePlaceholder } from "@/components/shared/page-placeholder"
import { getNavItem } from "@/lib/navigation"

export const metadata: Metadata = { title: "Interview Preparation" }

export default function Page() {
  return <PagePlaceholder item={getNavItem("/interview-preparation")} highlights={["Technical question sets","HR & behavioural practice","Answer feedback","Session history"]} />
}
