"use client";

import React, { useState } from "react";
import {
  CheckCircle2,
  Clock,
  Globe,
  Mail,
  MapPin,
  Phone,
  PlayCircle,
  Send,
  Share2,
} from "lucide-react";
import { useSiteData } from "@/context/SiteDataContext";
import { getWhatsAppUrl } from "@/lib/siteData";
import WhatsAppCallButtons from "@/components/WhatsAppCallButtons";

export default function ContactPage() {
  const { data, addEnquiry } = useSiteData();
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [petType, setPetType] = useState("Dog");
  const [service, setService] = useState("Monthly Package (₹2,999/Month)");
  const [message, setMessage] = useState("");
  const [submitted, setSubmitted] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState("");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true);
    setSubmitError("");
    try {
      const res = await fetch("/api/enquiries", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          customer_name: name,
          mobile_number: phone,
          pet_type: petType,
          interested_service: service,
          message,
        }),
      });
      if (!res.ok) {
        const err = await res.json().catch(() => ({}));
        throw new Error(err.error || "Could not submit enquiry.");
      }
      addEnquiry({ name, phone, petType, service, message });
      setSubmitted(true);
    } catch (err) {
      setSubmitError(
        err instanceof Error ? err.message : "Failed to submit enquiry."
      );
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="px-4 md:px-6 py-5 md:py-8 space-y-6">
      <div className="bg-gradient-to-r from-[#1E4620] to-[#2B5D2E] text-white rounded-2xl md:rounded-3xl p-5 md:p-8 shadow-sm">
        <h1 className="font-serif-heading text-2xl md:text-4xl font-extrabold">
          Contact Nancy Pet Grooming
        </h1>
        <p className="text-xs md:text-sm text-[#E8E2D2] mt-1.5 max-w-2xl">
          Reach us directly on WhatsApp or Phone for instant grooming enquiries,
          doorstep visits, or our ₹2,999/month package.
        </p>
        <WhatsAppCallButtons
          className="mt-4"
          whatsappMessage="Hello Nancy Pet Grooming! I have an enquiry regarding pet grooming."
          whatsappLabel="Chat on WhatsApp"
          callLabel={`Call ${data.business.phone}`}
        />
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        {/* Contact Details & Map */}
        <div className="space-y-4">
          <div className="bg-white border border-[#E8E2D2] rounded-2xl p-5 space-y-3.5">
            <h2 className="font-serif-heading text-xl font-extrabold text-[#163018]">
              Studio & Contact Information
            </h2>

            <div className="flex items-start gap-3 text-xs md:text-sm">
              <Phone className="w-4 h-4 text-[#1E4620] mt-0.5 shrink-0" />
              <div>
                <p className="font-bold text-[#163018]">Phone / WhatsApp</p>
                <p className="text-[#4A554A]">+91 {data.business.phone}</p>
              </div>
            </div>

            <div className="flex items-start gap-3 text-xs md:text-sm">
              <Mail className="w-4 h-4 text-[#1E4620] mt-0.5 shrink-0" />
              <div>
                <p className="font-bold text-[#163018]">Email</p>
                <p className="text-[#4A554A]">{data.business.email}</p>
              </div>
            </div>

            <div className="flex items-start gap-3 text-xs md:text-sm">
              <MapPin className="w-4 h-4 text-[#1E4620] mt-0.5 shrink-0" />
              <div>
                <p className="font-bold text-[#163018]">Address</p>
                <p className="text-[#4A554A]">{data.business.address}</p>
              </div>
            </div>

            <div className="flex items-start gap-3 text-xs md:text-sm">
              <Clock className="w-4 h-4 text-[#1E4620] mt-0.5 shrink-0" />
              <div>
                <p className="font-bold text-[#163018]">Working Hours</p>
                <p className="text-[#4A554A]">{data.business.workingHours}</p>
              </div>
            </div>

            <div className="pt-2 border-t border-[#F0EAE0] flex items-center gap-3">
              <a
                href={data.business.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-xs font-bold text-[#1E4620] bg-[#F9F6EE] px-3 py-1.5 rounded-full border border-[#E8E2D2]"
              >
                <Globe className="w-3.5 h-3.5" />
                Instagram
              </a>
              <a
                href={data.business.facebookUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-xs font-bold text-[#1E4620] bg-[#F9F6EE] px-3 py-1.5 rounded-full border border-[#E8E2D2]"
              >
                <Share2 className="w-3.5 h-3.5" />
                Facebook
              </a>
              <a
                href={data.business.youtubeUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-xs font-bold text-[#1E4620] bg-[#F9F6EE] px-3 py-1.5 rounded-full border border-[#E8E2D2]"
              >
                <PlayCircle className="w-3.5 h-3.5" />
                YouTube
              </a>
            </div>
          </div>

          {/* Google Maps Embed */}
          <div className="bg-white border border-[#E8E2D2] rounded-2xl overflow-hidden h-64">
            <iframe
              title="Nancy Pet Grooming Location"
              src={data.business.mapEmbedUrl}
              className="w-full h-full border-0"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>
        </div>

        {/* Customer Enquiry Form */}
        <div className="bg-white border border-[#E8E2D2] rounded-2xl p-5 md:p-6">
          <h2 className="font-serif-heading text-xl font-extrabold text-[#163018]">
            Send Us an Enquiry
          </h2>
          <p className="text-xs text-[#4A554A] mt-1">
            Submit your details below or send them directly to our WhatsApp.
          </p>

          {submitted ? (
            <div className="py-8 text-center">
              <CheckCircle2 className="w-12 h-12 text-[#1E4620] mx-auto mb-2" />
              <h3 className="text-lg font-bold text-[#163018]">
                Enquiry Received!
              </h3>
              <p className="text-xs text-[#4A554A] mt-1">
                Thank you, {name}. Our team will contact you on{" "}
                <strong>{phone}</strong> shortly.
              </p>
              <div className="mt-4 flex flex-wrap justify-center gap-2">
                <a
                  href={getWhatsAppUrl(
                    data.business.whatsappNumber,
                    `Hello Nancy Pet Grooming! Name: ${name}, Phone: ${phone}, Pet: ${petType}, Service: ${service}. ${message}`
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="bg-[#25D366] text-[#0E2411] text-xs font-bold px-4 py-2 rounded-full"
                >
                  Also Send on WhatsApp
                </a>
                <button
                  onClick={() => {
                    setSubmitted(false);
                    setName("");
                    setPhone("");
                    setMessage("");
                  }}
                  className="bg-[#1E4620] text-white text-xs font-bold px-4 py-2 rounded-full cursor-pointer"
                >
                  New Enquiry
                </button>
              </div>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="mt-4 space-y-3">
              <div>
                <label className="block text-xs font-bold text-[#1E4620] mb-1">
                  Your Name
                </label>
                <input
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Enter your name"
                  className="w-full px-3.5 py-2.5 rounded-xl bg-[#F9F6EE] border border-[#DCD3BE] text-xs md:text-sm"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-[#1E4620] mb-1">
                  Mobile Number
                </label>
                <input
                  type="tel"
                  required
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder="10-digit mobile number"
                  className="w-full px-3.5 py-2.5 rounded-xl bg-[#F9F6EE] border border-[#DCD3BE] text-xs md:text-sm"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-bold text-[#1E4620] mb-1">
                    Pet Type
                  </label>
                  <select
                    value={petType}
                    onChange={(e) => setPetType(e.target.value)}
                    className="w-full px-3 py-2.5 rounded-xl bg-[#F9F6EE] border border-[#DCD3BE] text-xs md:text-sm"
                  >
                    <option value="Dog">Dog</option>
                    <option value="Cat">Cat</option>
                    <option value="Both">Dog & Cat</option>
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-bold text-[#1E4620] mb-1">
                    Service Interested In
                  </label>
                  <select
                    value={service}
                    onChange={(e) => setService(e.target.value)}
                    className="w-full px-3 py-2.5 rounded-xl bg-[#F9F6EE] border border-[#DCD3BE] text-xs md:text-sm"
                  >
                    <option value="Monthly Package (₹2,999/Month)">
                      Monthly Package (₹2,999)
                    </option>
                    <option value="Doorstep Grooming">Doorstep Grooming</option>
                    {data.services.map((s) => (
                      <option key={s.id} value={s.title}>
                        {s.title}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-[#1E4620] mb-1">
                  Message / Breed Details
                </label>
                <textarea
                  rows={3}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Share your pet's breed, age, or preferred timing..."
                  className="w-full px-3.5 py-2.5 rounded-xl bg-[#F9F6EE] border border-[#DCD3BE] text-xs md:text-sm"
                />
              </div>

              {submitError && (
                <p className="text-xs font-bold text-red-600">{submitError}</p>
              )}
              <button
                type="submit"
                disabled={submitting}
                className="w-full bg-[#1E4620] hover:bg-[#163618] disabled:opacity-60 text-white font-bold text-xs md:text-sm py-3 rounded-full flex items-center justify-center gap-2 shadow-sm cursor-pointer"
              >
                <Send className="w-4 h-4" />
                {submitting ? "Submitting..." : "Submit Enquiry"}
              </button>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}
