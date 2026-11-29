import { ContactForm } from "@/components/contact-form"
import type { Metadata } from "next"
import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { ContactTabs } from "@/components/contact-tabs"
import { ContactInfo } from "@/components/contact-info"

export const metadata: Metadata = {
  title: "Contact Us | Blooms by Beth",
  description: "Get in touch with Blooms by Beth to discuss your garden project or schedule a consultation in the Charleston, SC area.",
}

export default function ContactPage() {
  return (
    <div className="flex min-h-screen flex-col">
      <Header />
      <main className="flex-1 py-16 md:py-24 px-4">
        <div className="container mx-auto max-w-4xl">
          <div className="text-center mb-10">
            <h1 className="text-4xl md:text-5xl font-serif text-sage-dark mb-4">Contact Us</h1>
            <p className="text-lg text-body max-w-2xl mx-auto mb-4">
              We&apos;d love to hear from you. Get in touch to discuss your garden project or schedule a consultation.
            </p>
            <p className="text-sm text-body max-w-2xl mx-auto italic">
              Please note: During planting season, our days are full and we spend most of our time getting our hands
              dirty. There may be a delay in our response, but we&apos;ll get back to you as soon as possible.
            </p>
          </div>

          <div className="mb-12">
            <ContactTabs active="new" />
          </div>

          <div className="max-w-2xl mx-auto mb-16">
            <ContactForm />
          </div>

          <ContactInfo />
        </div>
      </main>
      <Footer />
    </div>
  )
}

