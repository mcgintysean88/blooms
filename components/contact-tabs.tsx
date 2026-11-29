import Link from "next/link"
import { cn } from "@/lib/utils"

const tabs = [
  { key: "new", label: "New client", href: "/contact" },
  { key: "existing", label: "Existing client", href: "/contact/existing-client" },
] as const

/**
 * Switches between the new-client inquiry (/contact) and the existing-client
 * job request (/contact/existing-client). Plain links, so each form has its own
 * URL Beth can send to clients directly.
 */
export function ContactTabs({ active }: { active: (typeof tabs)[number]["key"] }) {
  return (
    <nav aria-label="Who is getting in touch" className="flex justify-center">
      <div className="inline-flex rounded-full bg-beige p-1">
        {tabs.map((tab) => {
          const isActive = tab.key === active
          return (
            <Link
              key={tab.key}
              href={tab.href}
              aria-current={isActive ? "page" : undefined}
              className={cn(
                "rounded-full px-5 py-2 text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring",
                isActive ? "bg-white text-sage-dark shadow-sm" : "text-body hover:text-sage",
              )}
            >
              {tab.label}
            </Link>
          )
        })}
      </div>
    </nav>
  )
}
