"use client";

import React from "react";
import { Button } from "./ui/button";
import { ArrowLeft } from "lucide-react";
import { useRouter } from "next/navigation";

export default function Back() {
  const router = useRouter();
  return (
    <Button
      variant={"link"}
      size={"sm"}
      onClick={() => router.back()}
      className="mb-2 -ml-2"
    >
      <ArrowLeft /> back
    </Button>
  );
}
