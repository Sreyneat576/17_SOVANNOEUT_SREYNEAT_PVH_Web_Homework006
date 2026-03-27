"use client";

import React from "react";
import Link from "next/link";
import { Home, Search } from "lucide-react";

export default function NotFound() {
  return (
    <div className="w-full flex min-h-screen flex-col items-center justify-center text-center">
      <div className="relative flex flex-col items-center justify-center">
        <h1 className="absolute text-[180px] font-black text-slate-50 select-none sm:text-[250px]">
          404
        </h1>

        <div className="relative z-10">
          <h2 className="text-4xl font-black text-[#0F172A] sm:text-5xl">
            Oops! Page not found.
          </h2>

          <p className="mx-auto mt-6 max-w-lg text-sm leading-relaxed text-slate-500">
            The page you are looking for might have been removed, had its name
            changed, or is temporarily unavailable. Don't worry, our products
            are still here!
          </p>

          <div className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row">
            <Link
              href="/"
              className="flex w-full items-center justify-center gap-2 rounded-xl bg-[#2563EB] px-8 py-4 text-sm font-bold text-white shadow-[0_10px_20px_-5px_rgba(37,99,235,0.3)] transition-all hover:bg-blue-700 active:scale-95 sm:w-auto"
            >
              <Home size={18} />
              Back to Homepage
            </Link>

            <Link
              href="/products"
              className="flex w-full items-center justify-center gap-2 rounded-xl border border-slate-200 bg-white px-8 py-4 text-sm font-bold text-slate-600 transition-all hover:bg-slate-50 active:scale-95 sm:w-auto"
            >
              <Search size={18} />
              Browse Products
            </Link>
          </div>

          <div className="mt-12">
            <p className="text-xs font-medium text-slate-400">
              Need help?{" "}
              <Link
                href="#"
                className="text-blue-600 hover:underline inline-flex items-center gap-1"
              >
                Contact Support
              </Link>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
