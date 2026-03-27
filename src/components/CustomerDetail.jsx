"use client";

import React from "react";
import Link from "next/link";
import { User, Calendar, Wallet, ArrowLeft, Trash2, Edit3 } from "lucide-react";

export default function CustomerDetail({ customer }) {
  if (!customer) return null;

  return (
    <div className="flex min-h-screen items-center justify-center ">
      <div className="flex w-full max-w-3xl overflow-hidden rounded-[40px] bg-white shadow-2xl">
        <div className="flex w-1/3 flex-col items-center justify-center bg-slate-50/50 p-8 border-r border-slate-100">
          <div className="relative mb-4 flex h-32 w-32 items-center justify-center rounded-full bg-white shadow-inner border-4 border-white ring-1 ring-slate-200">
            <User size={64} className="text-slate-300" />
          </div>
          <h2 className="text-center text-xl font-black text-[#0F172A] leading-tight">
            {`${customer.firstName} ${customer.lastName}`}
          </h2>
        </div>

        <div className="flex flex-1 flex-col p-10">
          <Link
            href="/customers"
            className="group mb-8 flex items-center gap-2 text-[10px] font-bold uppercase tracking-widest text-slate-400 hover:text-blue-600 transition-colors"
          >
            <ArrowLeft
              size={14}
              className="transition-transform group-hover:-translate-x-1"
            />
            Back to Customer Table
          </Link>

          <div className="grid grid-cols-2 gap-x-8 gap-y-6 mb-10">
            <div>
              <p className="mb-1 text-[10px] font-bold uppercase tracking-widest text-slate-400">
                Full Name
              </p>
              <div className="flex items-center gap-2 font-bold text-[#0F172A]">
                <User size={16} className="text-yellow-500" />
                <span className="truncate">{`${customer.firstName} ${customer.lastName}`}</span>
              </div>
            </div>

            <div>
              <p className="mb-1 text-[10px] font-bold uppercase tracking-widest text-slate-400">
                Total Spent
              </p>
              <div className="flex items-center gap-2 font-bold text-[#0F172A]">
                <div className="rounded bg-emerald-100 p-1">
                  <Wallet size={14} className="text-emerald-600" />
                </div>
                <span className="text-xl font-black">
                  ${customer.moneySpent || 0}
                </span>
              </div>
            </div>

            <div>
              <p className="mb-1 text-[10px] font-bold uppercase tracking-widest text-slate-400">
                Birthdate
              </p>
              <div className="flex items-center gap-2 font-bold text-[#0F172A]">
                <Calendar size={16} className="text-yellow-500" />
                <span>{customer.birthDate || "N/A"}</span>
              </div>
            </div>

            <div>
              <p className="mb-1 text-[10px] font-bold uppercase tracking-widest text-slate-400">
                Account ID
              </p>
              <div className="rounded-xl bg-slate-50 p-3 text-[10px] font-medium leading-relaxed text-slate-400 break-all border border-slate-100">
                {customer.customerId}
              </div>
            </div>
          </div>

          <div className="flex gap-4 mt-auto">
            <button className="flex-1 flex items-center justify-center gap-2 rounded-2xl bg-[#010618] py-4 text-sm font-bold text-white shadow-lg transition-all active:scale-95 hover:bg-slate-800">
              <Edit3 size={18} />
              Edit Profile
            </button>
            <button className="flex-1 flex items-center justify-center gap-2 rounded-2xl bg-red-50 py-4 text-sm font-bold text-red-500 transition-all hover:bg-red-100 active:scale-95">
              <Trash2 size={18} />
              Delete User
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
