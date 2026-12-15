import React from "react";

export default function PrivacyPolicyPage() {
  return (
    <div className="px-4 md:px-6 py-6 md:py-8 max-w-3xl mx-auto">
      <div className="bg-white border border-[#E8E2D2] rounded-2xl p-6 md:p-8 space-y-4">
        <h1 className="font-serif-heading text-2xl md:text-3xl font-extrabold text-[#163018]">
          Privacy Policy
        </h1>
        <p className="text-xs md:text-sm text-[#4A554A] leading-relaxed">
          Nancy Pet Grooming values your privacy and is committed to protecting
          the personal information you share when enquiring about our pet
          grooming services via WhatsApp, phone, or our contact form.
        </p>
        <h2 className="font-serif-heading text-lg font-bold text-[#163018]">
          1. Information We Collect
        </h2>
        <p className="text-xs md:text-sm text-[#4A554A] leading-relaxed">
          We collect only the details you voluntarily provide—such as your name,
          phone number, pet breed/age, and preferred grooming service or
          doorstep address—to respond to your enquiry and deliver grooming care.
        </p>
        <h2 className="font-serif-heading text-lg font-bold text-[#163018]">
          2. How We Use Your Information
        </h2>
        <p className="text-xs md:text-sm text-[#4A554A] leading-relaxed">
          Your information is used strictly to communicate with you regarding
          grooming packages, doorstep visits, and service updates. We never sell
          or rent your personal data to third parties.
        </p>
        <h2 className="font-serif-heading text-lg font-bold text-[#163018]">
          3. Data Security
        </h2>
        <p className="text-xs md:text-sm text-[#4A554A] leading-relaxed">
          Our website uses HTTPS/SSL encryption and restricted admin access to
          keep enquiry records secure. For any privacy questions, call us at
          9177661059.
        </p>
      </div>
    </div>
  );
}
