"use client";

import React, { useEffect, useState } from "react";
import { Search, Trash2 } from "lucide-react";
import AdminShell from "@/components/admin/AdminShell";
import { createSupabaseBrowserClient } from "@/lib/supabase/client";

const STATUSES = [
  "New",
  "Contacted",
  "In Progress",
  "Completed",
  "Cancelled",
] as const;

interface EnquiryRow {
  id: string;
  customer_name: string;
  mobile_number: string;
  pet_type: string;
  pet_breed: string;
  interested_service: string;
  message: string;
  status: (typeof STATUSES)[number];
  created_at: string;
}

export default function AdminEnquiriesPage() {
  const [enquiries, setEnquiries] = useState<EnquiryRow[]>([]);
  const [statusFilter, setStatusFilter] = useState<string>("All");
  const [search, setSearch] = useState("");

  const load = async () => {
    const supabase = createSupabaseBrowserClient();
    const { data } = await supabase
      .from("enquiries")
      .select("*")
      .order("created_at", { ascending: false });
    setEnquiries((data || []) as EnquiryRow[]);
  };

  useEffect(() => {
    load();
  }, []);

  const updateStatus = async (
    id: string,
    status: EnquiryRow["status"]
  ) => {
    const supabase = createSupabaseBrowserClient();
    await supabase.from("enquiries").update({ status }).eq("id", id);
    await load();
  };

  const deleteEnquiry = async (id: string) => {
    if (!confirm("Delete this enquiry?")) return;
    const supabase = createSupabaseBrowserClient();
    await supabase.from("enquiries").delete().eq("id", id);
    await load();
  };

  const filtered = enquiries.filter((e) => {
    const matchStatus =
      statusFilter === "All" || e.status === statusFilter;
    const matchSearch =
      !search.trim() ||
      e.customer_name.toLowerCase().includes(search.toLowerCase()) ||
      e.mobile_number.includes(search) ||
      e.interested_service.toLowerCase().includes(search.toLowerCase());
    return matchStatus && matchSearch;
  });

  return (
    <AdminShell
      title="Customer Enquiries"
      subtitle="View, filter, update status, and follow up on customer enquiries"
    >
      <div className="space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex flex-wrap gap-1.5">
            {["All", ...STATUSES].map((st) => (
              <button
                key={st}
                onClick={() => setStatusFilter(st)}
                className={`px-3 py-1.5 rounded-full text-xs font-bold cursor-pointer ${
                  statusFilter === st
                    ? "bg-[#1E4620] text-white"
                    : "bg-white border border-[#E5DEC9] text-[#163018]"
                }`}
              >
                {st}
              </button>
            ))}
          </div>

          <div className="relative w-full sm:w-64">
            <Search className="w-3.5 h-3.5 text-[#4A554A] absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search name, phone, service..."
              className="w-full pl-8 pr-3 py-2 rounded-full bg-white border border-[#E5DEC9] text-xs"
            />
          </div>
        </div>

        <div className="bg-white border border-[#E5DEC9] rounded-2xl p-4 space-y-2.5">
          {filtered.length === 0 ? (
            <p className="text-xs text-[#4A554A] text-center py-8">
              No enquiries match your filter.
            </p>
          ) : (
            filtered.map((enq) => (
              <div
                key={enq.id}
                className="bg-[#F9F6EE] border border-[#E5DEC9] rounded-xl p-3.5 flex flex-col sm:flex-row sm:items-center justify-between gap-3"
              >
                <div>
                  <p className="text-xs font-extrabold text-[#163018]">
                    {enq.customer_name} •{" "}
                    <a
                      href={`tel:${enq.mobile_number}`}
                      className="text-[#1E4620] underline"
                    >
                      {enq.mobile_number}
                    </a>{" "}
                    ({enq.pet_type}
                    {enq.pet_breed ? ` - ${enq.pet_breed}` : ""})
                  </p>
                  <p className="text-xs font-semibold text-[#8B6914] mt-0.5">
                    {enq.interested_service}
                  </p>
                  {enq.message && (
                    <p className="text-xs text-[#4A554A] mt-1">{enq.message}</p>
                  )}
                  <p className="text-[10px] text-[#7A847A] mt-1">
                    {new Date(enq.created_at).toLocaleString("en-IN")}
                  </p>
                </div>

                <div className="flex items-center gap-2 shrink-0">
                  <select
                    value={enq.status}
                    onChange={(e) =>
                      updateStatus(
                        enq.id,
                        e.target.value as EnquiryRow["status"]
                      )
                    }
                    className="px-3 py-1.5 rounded-full bg-white border border-[#DCD3BE] text-xs font-bold text-[#163018]"
                  >
                    {STATUSES.map((s) => (
                      <option key={s} value={s}>
                        {s}
                      </option>
                    ))}
                  </select>
                  <button
                    onClick={() => deleteEnquiry(enq.id)}
                    className="p-2 rounded-full bg-white border border-[#E5DEC9] text-red-600 cursor-pointer"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            ))
          )}
        </div>
      </div>
    </AdminShell>
  );
}
