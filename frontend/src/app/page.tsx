"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";

export default function RootPage() {
  const router = useRouter();

  useEffect(() => {
    const match = document.cookie.match(/(^| )auth-token=([^;]+)/);
    if (match && match[2]) {
      try {
        const payload = JSON.parse(Buffer.from(match[2], "base64").toString("utf-8"));
        if (payload.role === "admin") {
          router.push("/admin/dashboard");
        } else {
          router.push("/user/home");
        }
      } catch (e) {
        router.push("/login");
      }
    } else {
      router.push("/login");
    }
  }, [router]);

  return (
    <div className="min-h-screen bg-[#07030e] flex items-center justify-center text-xs text-purple-300/40">
      Loading...
    </div>
  );
}
