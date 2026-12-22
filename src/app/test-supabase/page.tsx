
"use client";

import { useEffect, useState } from "react";
import { supabase } from "@/lib/supabase";

export default function TestSupabase() {
  const [status, setStatus] = useState("Testing connection...");

  useEffect(() => {
    async function testConnection() {
      const { error } = await supabase
        .from("connection_test")
        .select("*")
        .limit(1);

      if (error && (error.code === "42P01" || error.code === "PGRST205")) {
        setStatus("Connected! Test table does not exist yet.");
      } else if (error) {
        setStatus("Connection error: " + error.message);
      } else {
        setStatus("Supabase connected successfully!");
      }
    }

    testConnection();
  }, []);

  return (
    <main className="min-h-screen bg-[#F6F4EC] p-10">
      <h1 className="text-2xl font-bold text-[#193D32]">
        CivicLens AI - Supabase Test
      </h1>

      <p className="mt-5 text-sm text-[#193D32]">
        {status}
      </p>
    </main>
  );
}
