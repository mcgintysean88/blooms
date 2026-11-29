import { Mail, MapPin } from "lucide-react"

export function ContactInfo() {
  return (
    <div className="border-t border-gray-200 pt-12">
      <h2 className="text-2xl font-serif text-sage-dark mb-8 text-center">Contact Information</h2>
      <div className="grid md:grid-cols-2 gap-8 max-w-2xl mx-auto">
        <div className="flex items-start gap-4">
          <div className="bg-sage-pale p-3 rounded-full">
            <Mail className="h-5 w-5 text-sage" />
          </div>
          <div>
            <h3 className="text-lg font-medium text-sage-dark">Email</h3>
            <p className="text-body">plant@bloomsbybethchs.com</p>
            <p className="text-sm text-body mt-1">
              We spend our days planting and tending to gardens. We will do our best to respond to all inquiries as promptly as possible.
            </p>
          </div>
        </div>

        <div className="flex items-start gap-4">
          <div className="bg-sage-pale p-3 rounded-full">
            <MapPin className="h-5 w-5 text-sage" />
          </div>
          <div>
            <h3 className="text-lg font-medium text-sage-dark">Location</h3>
            <p className="text-body">Mount Pleasant, South Carolina</p>
            <p className="text-sm text-body mt-1">
              Serving greater Charleston and the surrounding Lowcountry area.
            </p>
          </div>
        </div>
      </div>
    </div>
  )
}
