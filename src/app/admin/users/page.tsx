"use client";

import React, { useEffect, useState } from "react";
import { ShieldCheck, UserCheck, UserX } from "lucide-react";
import AdminShell from "@/components/admin/AdminShell";
import { createSupabaseBrowserClient } from "@/lib/supabase/client";

interface AdminRow {
  id: string;
  email: string;
  full_name: string;
  role: "super_admin" | "admin" | "editor";
  is_active: boolean;
  created_at: string;
}

export default function AdminUsersPage() {
  const [users, setUsers] = useState<AdminRow[]>([]);

  const load = async () => {
    const supabase = createSupabaseBrowserClient();
    const { data } = await supabase
      .from("admin_profiles")
      .select("*")
      .order("created_at", { ascending: true });
    setUsers((data || []) as AdminRow[]);
  };

  useEffect(() => {
    load();
  }, []);

  const toggleActive = async (u: AdminRow) => {
    const supabase = createSupabaseBrowserClient();
    await supabase
      .from("admin_profiles")
      .update({ is_active: !u.is_active })
      .eq("id", u.id);
    await load();
  };

  const updateRole = async (id: string, role: AdminRow["role"]) => {
    const supabase = createSupabaseBrowserClient();
    await supabase.from("admin_profiles").update({ role }).eq("id", id);
    await load();
  };

  return (
    <AdminShell
      title="Administrator Users"
      subtitle="Manage authorized admin roles and access (no public admin signup allowed)"
    >
      <div className="bg-white border border-[#E5DEC9] rounded-2xl p-5 space-y-4 max-w-3xl">
        <div className="flex items-center gap-2 text-xs text-[#4A554A] bg-[#F9F6EE] p-3 rounded-xl border border-[#E5DEC9]">
          <ShieldCheck className="w-4 h-4 text-[#1E4620] shrink-0" />
          <span>
            New administrators must first be created in Supabase Authentication
            and inserted into <code className="font-bold">admin_profiles</code>.
          </span>
        </div>

        <div className="space-y-2.5">
          {users.map((u) => (
            <div
              key={u.id}
              className="flex flex-wrap items-center justify-between gap-3 bg-[#F9F6EE] border border-[#E5DEC9] rounded-xl p-3.5"
            >
              <div>
                <p className="text-xs font-extrabold text-[#163018]">
                  {u.full_name} ({u.email})
                </p>
                <p className="text-[11px] text-[#4A554A]">
                  Status: {u.is_active ? "Active" : "Disabled"}
                </p>
              </div>
              <div className="flex items-center gap-2">
                <select
                  value={u.role}
                  onChange={(e) =>
                    updateRole(u.id, e.target.value as AdminRow["role"])
                  }
                  className="px-3 py-1.5 rounded-full bg-white border border-[#DCD3BE] text-xs font-bold"
                >
                  <option value="super_admin">super_admin</option>
                  <option value="admin">admin</option>
                  <option value="editor">editor</option>
                </select>
                <button
                  onClick={() => toggleActive(u)}
                  className="p-2 rounded-full bg-white border border-[#E5DEC9] text-[#1E4620] cursor-pointer"
                  title={u.is_active ? "Disable" : "Activate"}
                >
                  {u.is_active ? (
                    <UserCheck className="w-4 h-4" />
                  ) : (
                    <UserX className="w-4 h-4 text-red-600" />
                  )}
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </AdminShell>
  );
}
