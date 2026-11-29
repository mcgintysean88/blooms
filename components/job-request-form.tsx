"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Select } from "@/components/ui/select"
import { Textarea } from "@/components/ui/textarea"
import { submitJobRequest } from "@/app/actions"
import { cn } from "@/lib/utils"
import type { JobRequestFieldErrors, JobRequestFormData } from "@/types"

function Label({ htmlFor, children }: { htmlFor: keyof JobRequestFormData; children: React.ReactNode }) {
  return (
    <label htmlFor={htmlFor} className="text-sm font-medium text-sage-dark">
      {children}
    </label>
  )
}

/**
 * Existing-client job request. Shorter than <ContactForm />: Beth already knows
 * these clients, so there's no property type or budget — just who, where, what
 * and when. Every `name` must match what submitJobRequest reads from FormData.
 */
export function JobRequestForm() {
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle")
  const [errorMessage, setErrorMessage] = useState("")
  const [validationErrors, setValidationErrors] = useState<JobRequestFieldErrors>({})
  const [messageText, setMessageText] = useState("")
  const maxCharacters = 1000

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault()

    setStatus("loading")
    setErrorMessage("")
    setValidationErrors({})

    // Captured before the await — currentTarget is cleared once the event settles.
    const form = e.currentTarget
    const formData = new FormData(form)

    try {
      const response = await submitJobRequest(formData)

      if (response.success) {
        setStatus("success")
        form.reset()
        setMessageText("")
        return
      }

      setStatus("error")
      setErrorMessage(response.error)
      setValidationErrors(response.fieldErrors ?? {})
    } catch (error) {
      // Only reached if the action itself fails to run (network, deploy skew).
      console.error("Job request submission error:", error)
      setStatus("error")
      setErrorMessage("Failed to send your request. Please try again.")
    }
  }

  const getFieldError = (fieldName: keyof JobRequestFormData) =>
    validationErrors[fieldName]?.[0] ?? null

  const errorClass = (fieldName: keyof JobRequestFormData) =>
    getFieldError(fieldName) ? "border-red-500" : ""

  const fieldError = (fieldName: keyof JobRequestFormData) => {
    const message = getFieldError(fieldName)
    return message ? <p className="text-red-500 text-xs mt-1">{message}</p> : null
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-10">
      <fieldset className="min-w-0">
        <legend className="font-serif text-xl text-sage-dark">Your Information</legend>
        <div className="mt-6 space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="space-y-2">
              <Label htmlFor="firstName">First Name</Label>
              <Input id="firstName" name="firstName" required autoComplete="given-name" placeholder="First name" className={cn("w-full", errorClass("firstName"))} />
              {fieldError("firstName")}
            </div>
            <div className="space-y-2">
              <Label htmlFor="lastName">Last Name</Label>
              <Input id="lastName" name="lastName" required autoComplete="family-name" placeholder="Last name" className={cn("w-full", errorClass("lastName"))} />
              {fieldError("lastName")}
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="space-y-2">
              <Label htmlFor="email">Email</Label>
              <Input id="email" name="email" type="email" required autoComplete="email" placeholder="your.email@example.com" className={cn("w-full", errorClass("email"))} />
              {fieldError("email")}
            </div>
            <div className="space-y-2">
              <Label htmlFor="phone">Phone</Label>
              <Input id="phone" name="phone" type="tel" required autoComplete="tel" placeholder="(555) 555-5555" className={cn("w-full", errorClass("phone"))} />
              {fieldError("phone")}
            </div>
          </div>

          <div className="space-y-2">
            <Label htmlFor="contactMethod">Preferred Contact Method</Label>
            <Select id="contactMethod" name="contactMethod" required defaultValue="" className={errorClass("contactMethod")}>
              <option value="">Select a contact method</option>
              <option value="Phone">Phone</option>
              <option value="Email">Email</option>
              <option value="Text">Text</option>
              <option value="No preference">No preference</option>
            </Select>
            {fieldError("contactMethod")}
          </div>
        </div>
      </fieldset>

      <fieldset className="min-w-0">
        <legend className="font-serif text-xl text-sage-dark">Service Address</legend>
        <p className="mt-2 text-sm text-body">The property where you&apos;d like the work done.</p>
        <div className="mt-6 space-y-6">
          <div className="space-y-2">
            <Label htmlFor="street">Street Address</Label>
            <Input id="street" name="street" required autoComplete="address-line1" placeholder="123 Main Street" className={cn("w-full", errorClass("street"))} />
            {fieldError("street")}
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="space-y-2">
              <Label htmlFor="city">City</Label>
              <Input id="city" name="city" required autoComplete="address-level2" placeholder="City" className={cn("w-full", errorClass("city"))} />
              {fieldError("city")}
            </div>
            <div className="space-y-2">
              <Label htmlFor="zip">ZIP Code</Label>
              <Input id="zip" name="zip" required autoComplete="postal-code" inputMode="numeric" placeholder="ZIP Code" className={cn("w-full", errorClass("zip"))} />
              {fieldError("zip")}
            </div>
          </div>
        </div>
      </fieldset>

      <fieldset className="min-w-0">
        <legend className="font-serif text-xl text-sage-dark">Your Request</legend>
        <div className="mt-6 space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="space-y-2">
              <Label htmlFor="requestType">What do you need?</Label>
              <Select id="requestType" name="requestType" required defaultValue="" className={errorClass("requestType")}>
                <option value="">Select a request type</option>
                <option value="Seasonal planting">Seasonal planting / refresh</option>
                <option value="Garden maintenance">Garden maintenance</option>
                <option value="Plant replacement">Plant replacement</option>
                <option value="New project or addition">New project or addition</option>
                <option value="Other">Something else</option>
              </Select>
              {fieldError("requestType")}
            </div>
            <div className="space-y-2">
              <Label htmlFor="timeframe">Timing</Label>
              <Select id="timeframe" name="timeframe" required defaultValue="" className={errorClass("timeframe")}>
                <option value="">Select a timeframe</option>
                <option value="Immediate">As soon as possible</option>
                <option value="Within a month">Within the next month</option>
                <option value="Next season">Next season</option>
                <option value="Flexible">Flexible</option>
              </Select>
              {fieldError("timeframe")}
            </div>
          </div>

          <div className="space-y-2">
            <Label htmlFor="message">Details</Label>
            <div className="relative">
              <Textarea
                id="message"
                name="message"
                required
                placeholder="Which beds or areas, anything that's struggling, what you have in mind..."
                className={cn("min-h-[150px] w-full", errorClass("message"))}
                value={messageText}
                onChange={(e) => setMessageText(e.target.value.slice(0, maxCharacters))}
                maxLength={maxCharacters}
              />
              {fieldError("message")}
              <div className="text-xs text-body text-right mt-1">
                {messageText.length}/{maxCharacters}
              </div>
            </div>
          </div>
        </div>
      </fieldset>

      <Button type="submit" className="w-full bg-sage hover:bg-sage-hover text-white" disabled={status === "loading"}>
        {status === "loading" ? "Sending..." : "Send Request"}
      </Button>

      {status === "success" && (
        <p className="text-sage text-center">Thanks! We&apos;ve got your request and will be in touch to schedule it.</p>
      )}
      {status === "error" && <p className="text-red-500 text-center">{errorMessage}</p>}
    </form>
  )
}
