import React from "react";
import CustomerDetail from "@/components/CustomerDetail";
import { notFound } from "next/navigation";

export default async function Page({ params }) {
  const { id } = await params;

  const res = await fetch(
    `https://homework-api.noevchanmakara.site/api/v1/customers/${id}`
  );

  if (!res.ok) {
    return notFound();
  }

  const customerDetail = await res.json();
  const customer = customerDetail.payload;

  if (!customer) {
    return notFound();
  }

  return (
    <div className="w-full">
      <CustomerDetail customer={customer} />;
    </div>
  )
  
}