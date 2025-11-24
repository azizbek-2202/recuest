"use client"; // agar Next.js 13+ app router bo'lsa kerak

import React from "react";

const Page = () => {
  async function handleFetch() {
    try {
      const res = await fetch("https://fullcansalting-fullstackchi-production.up.railway.app/dasturlar");
      if (!res.ok) throw new Error(`Server error: ${res.status}`);
      const data = await res.json();
      console.log(data);
    } catch (error) {
      console.error("Fetch error:", error);
    }
  }

  return (
    <div className="p-4">
      <button
        onClick={handleFetch}
        className="px-4 py-2 bg-blue-500 text-white rounded"
      >
        Backendga request jo'natish
      </button>
    </div>
  );
};

export default Page;
