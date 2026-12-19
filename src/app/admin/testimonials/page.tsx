"use client";

import React, { useEffect, useState } from "react";
import { Eye, EyeOff, Plus, Star, Trash2 } from "lucide-react";
import AdminShell from "@/components/admin/AdminShell";
import { createSupabaseBrowserClient } from "@/lib/supabase/client";

interface TestimonialRow {
  id: string;
  customer_name: string;
  pet_name: string;
  pet_breed: string;
  review_text: string;
  rating: number;
  related_service: string;
  display_order: number;
  is_published: boolean;
}

export default function AdminTestimonialsPage() {
  const [items, setItems] = useState<TestimonialRow[]>([]);
  const [form, setForm] = useState({
    customer_name: "",
    pet_name: "",
    pet_breed: "",
    review_text: "",
    rating: 5,
    related_service: "Monthly Package ₹2,999",
  });

  const load = async () => {
    const supabase = createSupabaseBrowserClient();
    const { data } = await supabase
      .from("testimonials")
      .select("*")
      .order("display_order", { ascending: true });
    setItems((data || []) as TestimonialRow[]);
  };

  useEffect(() => {
    load();
  }, []);

  const handleAdd = async (e: React.FormEvent) => {
    e.preventDefault();
    const supabase = createSupabaseBrowserClient();
    await supabase.from("testimonials").insert({
      ...form,
      display_order: items.length + 1,
      is_published: true,
    });
    setForm({
      customer_name: "",
      pet_name: "",
      pet_breed: "",
      review_text: "",
      rating: 5,
      related_service: "Monthly Package ₹2,999",
    });
    await load();
  };

  const togglePublish = async (t: TestimonialRow) => {
    const supabase = createSupabaseBrowserClient();
    await supabase
      .from("testimonials")
      .update({ is_published: !t.is_published })
      .eq("id", t.id);
    await load();
  };

  const handleDelete = async (id: string) => {
    if (!confirm("Delete this testimonial?")) return;
    const supabase = createSupabaseBrowserClient();
    await supabase.from("testimonials").delete().eq("id", id);
    await load();
  };

  return (
    <AdminShell
      title="Testimonials Manager"
      subtitle="Add, publish/hide, and manage customer reviews"
    >
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
        <form
          onSubmit={handleAdd}
          className="lg:col-span-5 bg-white border border-[#E5DEC9] rounded-2xl p-5 space-y-3 h-fit"
        >
          <h2 className="font-serif-heading text-lg font-extrabold text-[#163018]">
            Add Testimonial
          </h2>
          <input
            type="text"
            required
            placeholder="Customer Name"
            value={form.customer_name}
            onChange={(e) =>
              setForm({ ...form, customer_name: e.target.value })
            }
            className="w-full px-3 py-2 rounded-xl bg-[#F9F6EE] border border-[#DCD3BE] text-xs"
          />
          <div className="grid grid-cols-2 gap-2">
            <input
              type="text"
              required
              placeholder="Pet Name (e.g. Coco)"
              value={form.pet_name}
              onChange={(e) => setForm({ ...form, pet_name: e.target.value })}
              className="px-3 py-2 rounded-xl bg-[#F9F6EE] border border-[#DCD3BE] text-xs"
            />
            <input
              type="text"
              placeholder="Pet Breed (e.g. Shih Tzu)"
              value={form.pet_breed}
              onChange={(e) => setForm({ ...form, pet_breed: e.target.value })}
              className="px-3 py-2 rounded-xl bg-[#F9F6EE] border border-[#DCD3BE] text-xs"
            />
          </div>
          <div className="grid grid-cols-2 gap-2">
            <select
              value={form.rating}
              onChange={(e) =>
                setForm({ ...form, rating: Number(e.target.value) })
              }
              className="px-3 py-2 rounded-xl bg-[#F9F6EE] border border-[#DCD3BE] text-xs"
            >
              <option value={5}>5 Stars</option>
              <option value={4}>4 Stars</option>
              <option value={3}>3 Stars</option>
            </select>
            <input
              type="text"
              placeholder="Related Service"
              value={form.related_service}
              onChange={(e) =>
                setForm({ ...form, related_service: e.target.value })
              }
              className="px-3 py-2 rounded-xl bg-[#F9F6EE] border border-[#DCD3BE] text-xs"
            />
          </div>
          <textarea
            rows={3}
            required
            placeholder="Review text..."
            value={form.review_text}
            onChange={(e) => setForm({ ...form, review_text: e.target.value })}
            className="w-full px-3 py-2 rounded-xl bg-[#F9F6EE] border border-[#DCD3BE] text-xs"
          />
          <button
            type="submit"
            className="w-full bg-[#1E4620] text-white text-xs font-bold py-2.5 rounded-full flex items-center justify-center gap-1 cursor-pointer"
          >
            <Plus className="w-4 h-4" /> Add Testimonial
          </button>
        </form>

        <div className="lg:col-span-7 bg-white border border-[#E5DEC9] rounded-2xl p-5 space-y-3">
          <h2 className="font-serif-heading text-lg font-extrabold text-[#163018]">
            Customer Reviews ({items.length})
          </h2>
          {items.map((t) => (
            <div
              key={t.id}
              className="bg-[#F9F6EE] border border-[#E5DEC9] rounded-2xl p-4 flex items-start justify-between gap-3"
            >
              <div>
                <div className="flex items-center gap-1 text-[#D4AF37] mb-1">
                  {Array.from({ length: t.rating }).map((_, i) => (
                    <Star key={i} className="w-3.5 h-3.5 fill-current" />
                  ))}
                </div>
                <p className="text-xs text-[#2E3D2E] italic">
                  &ldquo;{t.review_text}&rdquo;
                </p>
                <p className="text-xs font-bold text-[#163018] mt-1.5">
                  {t.customer_name} — {t.pet_name}
                  {t.pet_breed ? ` (${t.pet_breed})` : ""} •{" "}
                  <span className="text-[#8B6914]">{t.related_service}</span>
                </p>
              </div>
              <div className="flex items-center gap-1.5 shrink-0">
                <button
                  onClick={() => togglePublish(t)}
                  className="p-2 rounded-full bg-white border border-[#E5DEC9] text-[#1E4620] cursor-pointer"
                >
                  {t.is_published ? (
                    <Eye className="w-3.5 h-3.5" />
                  ) : (
                    <EyeOff className="w-3.5 h-3.5" />
                  )}
                </button>
                <button
                  onClick={() => handleDelete(t.id)}
                  className="p-2 rounded-full bg-white border border-[#E5DEC9] text-red-600 cursor-pointer"
                >
                  <Trash2 className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </AdminShell>
  );
}
