import CustomerHomepageCardComponent from "@/components/CustomerHomepageCardComponent";
import ProductHomepageCardComponent from "@/components/ProductHomepageCardComponent";
import Image from "next/image";

export default async function Home() {
  let customer = null;
  try {
    const res = await fetch('https://homework-api.noevchanmakara.site/api/v1/customers');
    if (!res.ok) {
      throw new Error('Failed to fetch customers');
    }
    customer = await res.json();
  } catch (error) {
    console.error('Error fetching customers:', error);
    customer = [];
  }

  return (
    <div className="flex justify-center items-center w-full m-10 gap-4">
      <ProductHomepageCardComponent />
      <CustomerHomepageCardComponent customer={customer} />
    </div>
  );
}
