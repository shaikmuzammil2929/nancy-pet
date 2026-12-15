"use client";

import React, { useEffect, useState } from "react";
import {
  CheckCircle2,
  Edit3,
  Image as ImageIcon,
  Lock,
  LogOut,
  Package,
  PawPrint,
  Phone,
  Plus,
  RotateCcw,
  ShieldCheck,
  Sparkles,
  Trash2,
} from "lucide-react";
import { useSiteData } from "@/context/SiteDataContext";
import { GalleryItem, ServiceItem } from "@/lib/siteData";

const ADMIN_PASSCODE = "nancy2026";

type AdminTab =
  | "enquiries"
  | "services"
  | "package"
  | "banners"
  | "gallery"
  | "contact";

export default function AdminPage() {
  const { data, updateData, resetToDefaults } = useSiteData();
  const [authed, setAuthed] = useState(false);
  const [passInput, setPassInput] = useState("");
  const [authError, setAuthError] = useState("");
  const [tab, setTab] = useState<AdminTab>("enquiries");
  const [toast, setToast] = useState("");

  // New Service form
  const [newTitle, setNewTitle] = useState("");
  const [newCategory, setNewCategory] = useState<ServiceItem["category"]>("Dog");
  const [newPrice, setNewPrice] = useState("₹999");
  const [newDuration, setNewDuration] = useState("45 Mins");
  const [newDesc, setNewDesc] = useState("");
  const [editingServiceId, setEditingServiceId] = useState<string | null>(null);

  // New Gallery form
  const [gTitle, setGTitle] = useState("");
  const [gCategory, setGCategory] =
    useState<GalleryItem["category"]>("Dogs & Cats");
  const [gType, setGType] = useState<GalleryItem["type"]>("image");
  const [gUrl, setGUrl] = useState("");
  const [gCaption, setGCaption] = useState("");

  // New Testimonial form
  const [tName, setTName] = useState("");
  const [tPet, setTPet] = useState("");
  const [tText, setTText] = useState("");

  useEffect(() => {
    if (sessionStorage.getItem("nancy_admin_authed") === "1") {
      setAuthed(true);
    }
  }, []);

  const notify = (msg: string) => {
    setToast(msg);
    setTimeout(() => setToast(""), 2500);
  };

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    if (passInput.trim() === ADMIN_PASSCODE) {
      sessionStorage.setItem("nancy_admin_authed", "1");
      setAuthed(true);
      setAuthError("");
    } else {
      setAuthError("Invalid passcode. Try 'nancy2026'.");
    }
  };

  const handleLogout = () => {
    sessionStorage.removeItem("nancy_admin_authed");
    setAuthed(false);
  };

  const handleSaveService = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newTitle.trim()) return;
    if (editingServiceId) {
      updateData((prev) => ({
        ...prev,
        services: prev.services.map((s) =>
          s.id === editingServiceId
            ? {
                ...s,
                title: newTitle,
                category: newCategory,
                price: newPrice,
                duration: newDuration,
                description: newDesc,
                fullDescription: newDesc,
              }
            : s
        ),
      }));
      setEditingServiceId(null);
      notify("Service updated!");
    } else {
      const item: ServiceItem = {
        id: `srv-${Date.now()}`,
        title: newTitle,
        category: newCategory,
        price: newPrice,
        duration: newDuration,
        description: newDesc || "Professional pet grooming care",
        fullDescription: newDesc || "Professional pet grooming care",
        image: data.services[0]?.image || "/images/hero-bg.png",
      };
      updateData((prev) => ({ ...prev, services: [item, ...prev.services] }));
      notify("Service added!");
    }
    setNewTitle("");
    setNewDesc("");
  };

  const handleAddGallery = (e: React.FormEvent) => {
    e.preventDefault();
    if (!gTitle.trim() || !gUrl.trim()) return;
    const item: GalleryItem = {
      id: `gal-${Date.now()}`,
      title: gTitle,
      category: gCategory,
      type: gType,
      url: gUrl,
      caption: gCaption || gTitle,
    };
    updateData((prev) => ({ ...prev, gallery: [item, ...prev.gallery] }));
    setGTitle("");
    setGUrl("");
    setGCaption("");
    notify("Gallery item added!");
  };

  const handleAddTestimonial = (e: React.FormEvent) => {
    e.preventDefault();
    if (!tName.trim() || !tText.trim()) return;
    updateData((prev) => ({
      ...prev,
      testimonials: [
        {
          id: `test-${Date.now()}`,
          name: tName,
          petName: tPet || "Happy Pet",
          rating: 5,
          text: tText,
          service: "Pet Grooming",
        },
        ...prev.testimonials,
      ],
    }));
    setTName("");
    setTPet("");
    setTText("");
    notify("Testimonial added!");
  };

  if (!authed) {
    return (
      <div className="px-4 py-12 flex justify-center">
        <div className="w-full max-w-sm bg-white border border-[#E8E2D2] rounded-3xl p-6 shadow-md">
          <div className="w-12 h-12 rounded-2xl bg-[#1E4620] text-[#D4AF37] flex items-center justify-center mx-auto mb-3">
            <Lock className="w-6 h-6" />
          </div>
          <h1 className="font-serif-heading text-2xl font-extrabold text-center text-[#163018]">
            Admin Login
          </h1>
          <p className="text-xs text-center text-[#4A554A] mt-1">
            Sign in to manage Nancy Pet Grooming services, packages, gallery &
            enquiries.
          </p>
          <form onSubmit={handleLogin} className="mt-5 space-y-3">
            <div>
              <label className="block text-xs font-bold text-[#1E4620] mb-1">
                Admin Passcode
              </label>
              <input
                type="password"
                value={passInput}
                onChange={(e) => setPassInput(e.target.value)}
                placeholder="Enter passcode (nancy2026)"
                className="w-full px-3.5 py-2.5 rounded-xl bg-[#F9F6EE] border border-[#DCD3BE] text-sm"
                required
              />
            </div>
            {authError && (
              <p className="text-xs font-semibold text-red-600">{authError}</p>
            )}
            <button
              type="submit"
              className="w-full bg-[#1E4620] hover:bg-[#163618] text-white font-bold py-2.5 rounded-full text-sm cursor-pointer"
            >
              Sign In
            </button>
          </form>
        </div>
      </div>
    );
  }

  return (
    <div className="px-4 md:px-6 py-5 md:py-8 space-y-5">
      {/* Top Admin Bar */}
      <div className="bg-[#1E4620] text-white rounded-2xl p-4 md:p-5 flex flex-wrap items-center justify-between gap-3">
        <div>
          <span className="text-[10px] uppercase tracking-widest text-[#D4AF37] font-bold flex items-center gap-1">
            <ShieldCheck className="w-3.5 h-3.5" />
            Nancy Pet Grooming CMS
          </span>
          <h1 className="font-serif-heading text-xl md:text-2xl font-extrabold">
            Admin Dashboard
          </h1>
        </div>
        <div className="flex items-center gap-2">
          <button
            onClick={() => {
              resetToDefaults();
              notify("Reset to default data!");
            }}
            className="inline-flex items-center gap-1 bg-white/15 hover:bg-white/25 text-xs font-bold px-3 py-2 rounded-full cursor-pointer"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            Reset
          </button>
          <button
            onClick={handleLogout}
            className="inline-flex items-center gap-1 bg-[#D4AF37] text-[#163018] text-xs font-bold px-3.5 py-2 rounded-full cursor-pointer"
          >
            <LogOut className="w-3.5 h-3.5" />
            Logout
          </button>
        </div>
      </div>

      {toast && (
        <div className="bg-[#1E4620] text-white text-xs font-bold px-4 py-2.5 rounded-xl flex items-center gap-2 shadow-sm">
          <CheckCircle2 className="w-4 h-4 text-[#D4AF37]" />
          {toast}
        </div>
      )}

      {/* Admin Stats */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
        <div className="bg-white border border-[#E8E2D2] rounded-2xl p-3.5">
          <p className="text-[11px] font-semibold text-[#4A554A]">Services</p>
          <p className="text-2xl font-extrabold text-[#163018]">
            {data.services.length}
          </p>
        </div>
        <div className="bg-white border border-[#E8E2D2] rounded-2xl p-3.5">
          <p className="text-[11px] font-semibold text-[#4A554A]">
            Gallery Items
          </p>
          <p className="text-2xl font-extrabold text-[#163018]">
            {data.gallery.length}
          </p>
        </div>
        <div className="bg-white border border-[#E8E2D2] rounded-2xl p-3.5">
          <p className="text-[11px] font-semibold text-[#4A554A]">
            Testimonials
          </p>
          <p className="text-2xl font-extrabold text-[#163018]">
            {data.testimonials.length}
          </p>
        </div>
        <div className="bg-white border border-[#E8E2D2] rounded-2xl p-3.5">
          <p className="text-[11px] font-semibold text-[#4A554A]">Enquiries</p>
          <p className="text-2xl font-extrabold text-[#8B6914]">
            {data.enquiries.length}
          </p>
        </div>
      </div>

      {/* Tabs */}
      <div className="flex flex-wrap gap-1.5">
        {[
          { id: "enquiries", label: "Enquiries", icon: Phone },
          { id: "services", label: "Services", icon: PawPrint },
          { id: "package", label: "Monthly Package", icon: Package },
          { id: "banners", label: "Banners / About / Doorstep", icon: Sparkles },
          { id: "gallery", label: "Gallery & Reviews", icon: ImageIcon },
          { id: "contact", label: "Contact & Social", icon: Phone },
        ].map((t) => {
          const Icon = t.icon;
          return (
            <button
              key={t.id}
              onClick={() => setTab(t.id as AdminTab)}
              className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full text-xs font-bold transition cursor-pointer ${
                tab === t.id
                  ? "bg-[#1E4620] text-white"
                  : "bg-white border border-[#E8E2D2] text-[#1E2B1E]"
              }`}
            >
              <Icon className="w-3.5 h-3.5" />
              {t.label}
            </button>
          );
        })}
      </div>

      {/* TAB 1: ENQUIRIES */}
      {tab === "enquiries" && (
        <div className="bg-white border border-[#E8E2D2] rounded-2xl p-5 space-y-3">
          <h2 className="font-serif-heading text-lg font-bold text-[#163018]">
            Customer Enquiries
          </h2>
          {data.enquiries.length === 0 ? (
            <p className="text-xs text-[#4A554A]">
              No enquiries submitted yet from the Contact Us form.
            </p>
          ) : (
            <div className="space-y-2.5">
              {data.enquiries.map((enq) => (
                <div
                  key={enq.id}
                  className="bg-[#F9F6EE] border border-[#E8E2D2] rounded-xl p-3.5 flex flex-wrap items-center justify-between gap-2"
                >
                  <div>
                    <p className="text-xs font-bold text-[#163018]">
                      {enq.name} • {enq.phone} ({enq.petType})
                    </p>
                    <p className="text-xs text-[#1E4620] font-semibold">
                      {enq.service}
                    </p>
                    {enq.message && (
                      <p className="text-xs text-[#4A554A] mt-0.5">
                        {enq.message}
                      </p>
                    )}
                    <p className="text-[10px] text-[#7A847A] mt-1">
                      {enq.createdAt}
                    </p>
                  </div>
                  <button
                    onClick={() =>
                      updateData((prev) => ({
                        ...prev,
                        enquiries: prev.enquiries.filter((e) => e.id !== enq.id),
                      }))
                    }
                    className="p-2 rounded-full bg-white border border-[#E8E2D2] text-red-600 cursor-pointer"
                    aria-label="Delete enquiry"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                  </button>
                </div>
              ))}
            </div>
          )}
        </div>
      )}

      {/* TAB 2: SERVICES */}
      {tab === "services" && (
        <div className="grid grid-cols-1 md:grid-cols-12 gap-4">
          <form
            onSubmit={handleSaveService}
            className="md:col-span-5 bg-white border border-[#E8E2D2] rounded-2xl p-4 space-y-3 h-fit"
          >
            <h2 className="font-serif-heading text-lg font-bold text-[#163018]">
              {editingServiceId ? "Edit Service" : "Add New Service"}
            </h2>
            <input
              type="text"
              placeholder="Service Title"
              value={newTitle}
              onChange={(e) => setNewTitle(e.target.value)}
              className="w-full px-3 py-2 rounded-xl bg-[#F9F6EE] border border-[#DCD3BE] text-xs"
              required
            />
            <div className="grid grid-cols-2 gap-2">
              <select
                value={newCategory}
                onChange={(e) =>
                  setNewCategory(e.target.value as ServiceItem["category"])
                }
                className="px-3 py-2 rounded-xl bg-[#F9F6EE] border border-[#DCD3BE] text-xs"
              >
                <option value="Dog">Dog</option>
                <option value="Cat">Cat</option>
                <option value="Spa">Spa</option>
                <option value="Hygiene">Hygiene</option>
                <option value="Doorstep">Doorstep</option>
              </select>
              <input
                type="text"
                placeholder="Price (e.g. ₹999)"
                value={newPrice}
                onChange={(e) => setNewPrice(e.target.value)}
                className="px-3 py-2 rounded-xl bg-[#F9F6EE] border border-[#DCD3BE] text-xs"
              />
            </div>
            <input
              type="text"
              placeholder="Duration (e.g. 45 Mins)"
              value={newDuration}
              onChange={(e) => setNewDuration(e.target.value)}
              className="w-full px-3 py-2 rounded-xl bg-[#F9F6EE] border border-[#DCD3BE] text-xs"
            />
            <textarea
              rows={3}
              placeholder="Service description"
              value={newDesc}
              onChange={(e) => setNewDesc(e.target.value)}
              className="w-full px-3 py-2 rounded-xl bg-[#F9F6EE] border border-[#DCD3BE] text-xs"
            />
            <button
              type="submit"
              className="w-full bg-[#1E4620] text-white text-xs font-bold py-2.5 rounded-full flex items-center justify-center gap-1 cursor-pointer"
            >
              <Plus className="w-3.5 h-3.5" />
              {editingServiceId ? "Update Service" : "Add Service"}
            </button>
          </form>

          <div className="md:col-span-7 bg-white border border-[#E8E2D2] rounded-2xl p-4 space-y-2.5">
            <h2 className="font-serif-heading text-lg font-bold text-[#163018]">
              Existing Services ({data.services.length})
            </h2>
            <div className="max-h-[460px] overflow-y-auto space-y-2 pr-1">
              {data.services.map((s) => (
                <div
                  key={s.id}
                  className="bg-[#F9F6EE] border border-[#E8E2D2] rounded-xl p-3 flex items-center justify-between gap-2"
                >
                  <div>
                    <p className="text-xs font-bold text-[#163018]">
                      {s.title}{" "}
                      <span className="text-[#8B6914]">({s.price})</span>
                    </p>
                    <p className="text-[11px] text-[#4A554A]">{s.description}</p>
                  </div>
                  <div className="flex items-center gap-1.5 shrink-0">
                    <button
                      onClick={() => {
                        setEditingServiceId(s.id);
                        setNewTitle(s.title);
                        setNewCategory(s.category);
                        setNewPrice(s.price);
                        setNewDuration(s.duration);
                        setNewDesc(s.description);
                      }}
                      className="p-1.5 rounded-full bg-white border border-[#E8E2D2] text-[#1E4620] cursor-pointer"
                      aria-label="Edit service"
                    >
                      <Edit3 className="w-3.5 h-3.5" />
                    </button>
                    <button
                      onClick={() => {
                        updateData((prev) => ({
                          ...prev,
                          services: prev.services.filter((x) => x.id !== s.id),
                        }));
                        notify("Service deleted");
                      }}
                      className="p-1.5 rounded-full bg-white border border-[#E8E2D2] text-red-600 cursor-pointer"
                      aria-label="Delete service"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* TAB 3: MONTHLY PACKAGE */}
      {tab === "package" && (
        <div className="bg-white border border-[#E8E2D2] rounded-2xl p-5 space-y-3">
          <h2 className="font-serif-heading text-lg font-bold text-[#163018]">
            Manage Monthly Package
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div>
              <label className="block text-xs font-bold text-[#1E4620] mb-1">
                Package Price
              </label>
              <input
                type="text"
                value={data.monthlyPackage.price}
                onChange={(e) =>
                  updateData((prev) => ({
                    ...prev,
                    monthlyPackage: {
                      ...prev.monthlyPackage,
                      price: e.target.value,
                    },
                    banners: { ...prev.banners, packagePrice: e.target.value },
                  }))
                }
                className="w-full px-3 py-2 rounded-xl bg-[#F9F6EE] border border-[#DCD3BE] text-xs"
              />
            </div>
            <div>
              <label className="block text-xs font-bold text-[#1E4620] mb-1">
                Tagline
              </label>
              <input
                type="text"
                value={data.monthlyPackage.tagline}
                onChange={(e) =>
                  updateData((prev) => ({
                    ...prev,
                    monthlyPackage: {
                      ...prev.monthlyPackage,
                      tagline: e.target.value,
                    },
                  }))
                }
                className="w-full px-3 py-2 rounded-xl bg-[#F9F6EE] border border-[#DCD3BE] text-xs"
              />
            </div>
          </div>
          <p className="text-[11px] text-[#4A554A]">
            Changes apply immediately across the Home banner and Monthly Packages
            page.
          </p>
        </div>
      )}

      {/* TAB 4: BANNERS, ABOUT & DOORSTEP */}
      {tab === "banners" && (
        <div className="bg-white border border-[#E8E2D2] rounded-2xl p-5 space-y-4">
          <h2 className="font-serif-heading text-lg font-bold text-[#163018]">
            Update Banners, About Us & Doorstep Info
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            <div>
              <label className="block text-xs font-bold text-[#1E4620] mb-1">
                Hero Subtitle
              </label>
              <input
                type="text"
                value={data.banners.heroSubtitle}
                onChange={(e) =>
                  updateData((prev) => ({
                    ...prev,
                    banners: { ...prev.banners, heroSubtitle: e.target.value },
                  }))
                }
                className="w-full px-3 py-2 rounded-xl bg-[#F9F6EE] border border-[#DCD3BE] text-xs"
              />
            </div>
            <div>
              <label className="block text-xs font-bold text-[#1E4620] mb-1">
                Doorstep Charges Note
              </label>
              <input
                type="text"
                value={data.doorstep.chargesNote}
                onChange={(e) =>
                  updateData((prev) => ({
                    ...prev,
                    doorstep: { ...prev.doorstep, chargesNote: e.target.value },
                  }))
                }
                className="w-full px-3 py-2 rounded-xl bg-[#F9F6EE] border border-[#DCD3BE] text-xs"
              />
            </div>
          </div>
          <div>
            <label className="block text-xs font-bold text-[#1E4620] mb-1">
              About Us Introduction
            </label>
            <textarea
              rows={3}
              value={data.about.intro}
              onChange={(e) =>
                updateData((prev) => ({
                  ...prev,
                  about: { ...prev.about, intro: e.target.value },
                }))
              }
              className="w-full px-3 py-2 rounded-xl bg-[#F9F6EE] border border-[#DCD3BE] text-xs"
            />
          </div>
        </div>
      )}

      {/* TAB 5: GALLERY & TESTIMONIALS */}
      {tab === "gallery" && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <form
            onSubmit={handleAddGallery}
            className="bg-white border border-[#E8E2D2] rounded-2xl p-4 space-y-3"
          >
            <h2 className="font-serif-heading text-lg font-bold text-[#163018]">
              Upload / Add Gallery Image or Video
            </h2>
            <input
              type="text"
              placeholder="Title"
              value={gTitle}
              onChange={(e) => setGTitle(e.target.value)}
              className="w-full px-3 py-2 rounded-xl bg-[#F9F6EE] border border-[#DCD3BE] text-xs"
              required
            />
            <div className="grid grid-cols-2 gap-2">
              <select
                value={gCategory}
                onChange={(e) =>
                  setGCategory(e.target.value as GalleryItem["category"])
                }
                className="px-3 py-2 rounded-xl bg-[#F9F6EE] border border-[#DCD3BE] text-xs"
              >
                <option value="Dogs & Cats">Dogs & Cats</option>
                <option value="Before & After">Before & After</option>
                <option value="Haircut & Styling">Haircut & Styling</option>
                <option value="Grooming Centre">Grooming Centre</option>
                <option value="Videos">Videos</option>
                <option value="Customer Pets">Customer Pets</option>
              </select>
              <select
                value={gType}
                onChange={(e) =>
                  setGType(e.target.value as GalleryItem["type"])
                }
                className="px-3 py-2 rounded-xl bg-[#F9F6EE] border border-[#DCD3BE] text-xs"
              >
                <option value="image">Image</option>
                <option value="video">Video</option>
              </select>
            </div>
            <input
              type="url"
              placeholder="Image / Video URL"
              value={gUrl}
              onChange={(e) => setGUrl(e.target.value)}
              className="w-full px-3 py-2 rounded-xl bg-[#F9F6EE] border border-[#DCD3BE] text-xs"
              required
            />
            <input
              type="text"
              placeholder="Caption"
              value={gCaption}
              onChange={(e) => setGCaption(e.target.value)}
              className="w-full px-3 py-2 rounded-xl bg-[#F9F6EE] border border-[#DCD3BE] text-xs"
            />
            <button
              type="submit"
              className="w-full bg-[#1E4620] text-white text-xs font-bold py-2.5 rounded-full cursor-pointer"
            >
              Add to Gallery
            </button>
          </form>

          <form
            onSubmit={handleAddTestimonial}
            className="bg-white border border-[#E8E2D2] rounded-2xl p-4 space-y-3"
          >
            <h2 className="font-serif-heading text-lg font-bold text-[#163018]">
              Add Customer Testimonial
            </h2>
            <input
              type="text"
              placeholder="Customer Name"
              value={tName}
              onChange={(e) => setTName(e.target.value)}
              className="w-full px-3 py-2 rounded-xl bg-[#F9F6EE] border border-[#DCD3BE] text-xs"
              required
            />
            <input
              type="text"
              placeholder="Pet Name & Breed"
              value={tPet}
              onChange={(e) => setTPet(e.target.value)}
              className="w-full px-3 py-2 rounded-xl bg-[#F9F6EE] border border-[#DCD3BE] text-xs"
            />
            <textarea
              rows={3}
              placeholder="Customer review..."
              value={tText}
              onChange={(e) => setTText(e.target.value)}
              className="w-full px-3 py-2 rounded-xl bg-[#F9F6EE] border border-[#DCD3BE] text-xs"
              required
            />
            <button
              type="submit"
              className="w-full bg-[#B88B28] text-white text-xs font-bold py-2.5 rounded-full cursor-pointer"
            >
              Add Testimonial
            </button>
          </form>
        </div>
      )}

      {/* TAB 6: CONTACT & SOCIAL */}
      {tab === "contact" && (
        <div className="bg-white border border-[#E8E2D2] rounded-2xl p-5 space-y-3">
          <h2 className="font-serif-heading text-lg font-bold text-[#163018]">
            Contact Details & Social Media Links
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div>
              <label className="block text-xs font-bold text-[#1E4620] mb-1">
                Phone Number
              </label>
              <input
                type="text"
                value={data.business.phone}
                onChange={(e) =>
                  updateData((prev) => ({
                    ...prev,
                    business: {
                      ...prev.business,
                      phone: e.target.value,
                      whatsappNumber: `91${e.target.value.replace(/^91/, "")}`,
                    },
                  }))
                }
                className="w-full px-3 py-2 rounded-xl bg-[#F9F6EE] border border-[#DCD3BE] text-xs"
              />
            </div>
            <div>
              <label className="block text-xs font-bold text-[#1E4620] mb-1">
                Working Hours
              </label>
              <input
                type="text"
                value={data.business.workingHours}
                onChange={(e) =>
                  updateData((prev) => ({
                    ...prev,
                    business: { ...prev.business, workingHours: e.target.value },
                  }))
                }
                className="w-full px-3 py-2 rounded-xl bg-[#F9F6EE] border border-[#DCD3BE] text-xs"
              />
            </div>
            <div>
              <label className="block text-xs font-bold text-[#1E4620] mb-1">
                Instagram URL
              </label>
              <input
                type="url"
                value={data.business.instagramUrl}
                onChange={(e) =>
                  updateData((prev) => ({
                    ...prev,
                    business: { ...prev.business, instagramUrl: e.target.value },
                  }))
                }
                className="w-full px-3 py-2 rounded-xl bg-[#F9F6EE] border border-[#DCD3BE] text-xs"
              />
            </div>
            <div>
              <label className="block text-xs font-bold text-[#1E4620] mb-1">
                Facebook URL
              </label>
              <input
                type="url"
                value={data.business.facebookUrl}
                onChange={(e) =>
                  updateData((prev) => ({
                    ...prev,
                    business: { ...prev.business, facebookUrl: e.target.value },
                  }))
                }
                className="w-full px-3 py-2 rounded-xl bg-[#F9F6EE] border border-[#DCD3BE] text-xs"
              />
            </div>
          </div>
          <div>
            <label className="block text-xs font-bold text-[#1E4620] mb-1">
              Business Address
            </label>
            <input
              type="text"
              value={data.business.address}
              onChange={(e) =>
                updateData((prev) => ({
                  ...prev,
                  business: { ...prev.business, address: e.target.value },
                }))
              }
              className="w-full px-3 py-2 rounded-xl bg-[#F9F6EE] border border-[#DCD3BE] text-xs"
            />
          </div>
        </div>
      )}
    </div>
  );
}
