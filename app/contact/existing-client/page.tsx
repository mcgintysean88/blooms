import type { Metadata } from "next"
import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { ContactTabs } from "@/components/contact-tabs"
import { ContactInfo } from "@/components/contact-info"
import { JobRequestForm } from "@/components/job-request-form"

export const metadata: Metadata = {
  title: "Existing Client Requests | Blooms by Beth",
  description: "Already a Blooms by Beth client? Request seasonal planting, maintenance or a new project for your garden.",
}

export default function ExistingClientPage() {
  return (
    <div className="flex min-h-screen flex-col">
      <Header />
      <main className="flex-1 py-16 md:py-24 px-4">
        <div className="container mx-auto max-w-4xl">
          <div className="text-center mb-10">
            <h1 className="text-4xl md:text-5xl font-serif text-sage-dark mb-4">Existing Client Requests</h1>
            <p className="text-lg text-body max-w-2xl mx-auto mb-4">
              Welcome back. Let us know what your garden needs next, whether that&apos;s a seasonal refresh, some
              upkeep, or a new project, and we&apos;ll get it on the schedule.
            </p>
            <p className="text-sm text-body max-w-2xl mx-auto italic">
              During planting season our days are full, so there may be a short delay before we reply. We&apos;ll get
              back to you as soon as we can.
            </p>
          </div>

          <div className="mb-12">
            <ContactTabs active="existing" />
          </div>

          <div className="max-w-2xl mx-auto mb-16">
            <JobRequestForm />
          </div>

          <ContactInfo />
        </div>
      </main>
      <Footer />
    </div>
  )
}
