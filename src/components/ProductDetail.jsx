"use client";

import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, ShoppingCart, Heart, Share2, Minus, Plus } from "lucide-react";

export default function ProductDetail({ product }) {
  const [quantity, setQuantity] = useState(1);

  return (
    <div className="flex min-h-screen items-center justify-center">
      <div className="flex w-full max-w-5xl overflow-hidden rounded-[40px] bg-white shadow-2xl">
        
        
        <div className="relative flex w-[45%] flex-col items-center justify-center bg-slate-50/50 p-12 border-r border-slate-100">
         
          <div className="absolute left-8 top-8 flex flex-col gap-2">
            <span className="rounded-full bg-[#0F172A] px-3 py-1 text-[10px] font-bold text-white uppercase tracking-wider">
              New Arrival
            </span>
            <span className="rounded-full bg-[#E0F2FE] px-3 py-1 text-[10px] font-bold text-[#0EA5E9] uppercase tracking-wider">
              Free Shipping
            </span>
          </div>

          
          <div className="absolute right-8 top-8 flex flex-col gap-3">
            <button className="rounded-full border border-slate-200 bg-white p-2 text-slate-400 hover:text-red-500 shadow-sm transition-colors">
              <Heart size={18} />
            </button>
            <button className="rounded-full border border-slate-200 bg-white p-2 text-slate-400 hover:text-blue-500 shadow-sm transition-colors">
              <Share2 size={18} />
            </button>
          </div>

          <div className="relative aspect-square w-full scale-110 mt-20">
            <Image
              src={"/images/product.jpg"}
              alt={product.name}
              width={600}
              height={500}
              className="object-contain drop-shadow-2xl"
            />
          </div>
        </div>

        
        <div className="flex flex-1 flex-col p-12">
          <Link
            href="/products"
            className="group mb-8 flex items-center gap-2 text-[10px] font-bold uppercase tracking-widest text-slate-400 hover:text-blue-600 transition-colors"
          >
            <ArrowLeft size={14} className="transition-transform group-hover:-translate-x-1" />
            Back to Product
          </Link>

          <div className="mb-6">
            <p className="mb-2 text-xs font-bold uppercase tracking-[0.2em] text-[#0EA5E9]">
              Premium Experience
            </p>
            <h1 className="text-5xl font-black leading-tight text-[#0F172A]">
              {product.name}
            </h1>
          </div>

          <div className="mb-8 flex items-baseline gap-4">
            <span className="text-4xl font-black text-[#0F172A]">
              ${product.price}
            </span>
            <span className="text-lg font-bold text-slate-300 line-through">
              $1800
            </span>
            <span className="rounded bg-emerald-50 px-2 py-1 text-[10px] font-bold text-emerald-500 uppercase">
              Save 20% Today
            </span>
          </div>

          <div className="mb-10 border-l-4 border-[#0EA5E9] bg-slate-50 p-4">
            <p className="text-sm leading-relaxed text-slate-500 italic">
              {product.description || "No description available for this item."}
            </p>
          </div>

          
          <div className="mb-10">
            <p className="mb-3 text-[10px] font-bold uppercase tracking-widest text-slate-400">
              Select Quantity
            </p>
            <div className="flex w-32 items-center justify-between rounded-xl bg-slate-50 p-1 border border-slate-100">
              <button 
                onClick={() => setQuantity(Math.max(1, quantity - 1))}
                className="flex h-8 w-8 items-center justify-center rounded-lg text-slate-400 hover:bg-white hover:text-slate-900 transition-all"
              >
                <Minus size={16} />
              </button>
              <span className="font-bold text-slate-900">{quantity}</span>
              <button 
                onClick={() => setQuantity(quantity + 1)}
                className="flex h-8 w-8 items-center justify-center rounded-lg text-slate-400 hover:bg-white hover:text-slate-900 transition-all"
              >
                <Plus size={16} />
              </button>
            </div>
          </div>

          {/* Action Buttons */}
          <div className="flex gap-4">
            <button className="flex-[2] flex items-center justify-center gap-3 rounded-2xl bg-[#010618] py-5 text-sm font-bold text-white shadow-xl transition-all active:scale-95 hover:bg-slate-800">
              <ShoppingCart size={20} />
              Add to Cart
            </button>
            <button className="flex-1 rounded-2xl border border-slate-200 py-5 text-sm font-bold text-slate-500 transition-all hover:bg-slate-50 active:scale-95">
              Buy Now
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}