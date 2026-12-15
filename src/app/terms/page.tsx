import React from "react";

export default function TermsPage() {
  return (
    <div className="px-4 md:px-6 py-6 md:py-8 max-w-3xl mx-auto">
      <div className="bg-white border border-[#E8E2D2] rounded-2xl p-6 md:p-8 space-y-4">
        <h1 className="font-serif-heading text-2xl md:text-3xl font-extrabold text-[#163018]">
          Terms & Conditions
        </h1>
        <p className="text-xs md:text-sm text-[#4A554A] leading-relaxed">
          Welcome to Nancy Pet Grooming. By enquiring about or availing our
          studio or doorstep grooming services, you agree to the following
          terms.
        </p>
        <h2 className="font-serif-heading text-lg font-bold text-[#163018]">
          1. Service Enquiries & Scheduling
        </h2>
        <p className="text-xs md:text-sm text-[#4A554A] leading-relaxed">
          All grooming sessions and monthly packages (₹2,999/Month) are
          confirmed directly via WhatsApp or phone call (9177661059). No online
          payment gateway is operated on this website.
        </p>
        <h2 className="font-serif-heading text-lg font-bold text-[#163018]">
          2. Pet Health & Safety
        </h2>
        <p className="text-xs md:text-sm text-[#4A554A] leading-relaxed">
          Pet parents must inform our groomers in advance of any allergies, skin
          conditions, ticks/fleas, or behavioral sensitivities so we can tailor
          the grooming process safely.
        </p>
        <h2 className="font-serif-heading text-lg font-bold text-[#163018]">
          3. Doorstep Grooming Requirements
        </h2>
        <p className="text-xs md:text-sm text-[#4A554A] leading-relaxed">
          For doorstep sessions, customers are requested to provide access to a
          clean water source and a standard electrical outlet for drying tools.
        </p>
      </div>
    </div>
  );
}
