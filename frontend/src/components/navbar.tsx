"use client";

import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { useAuth } from "@/context/auth-context";
import { User2 } from "lucide-react";
import Link from "next/link";
import MaxWidthWrapper from "./max-width-wrapper";
import { Button } from "./ui/button";

export default function Navbar() {
  const auth = useAuth();

  return (
    <nav className="p-4 border-b mb-8 sticky top-0 bg-background z-50">
      <MaxWidthWrapper className="flex items-center justify-between">
        <h1 className="font-semibold text-lg">Assignment</h1>
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button variant={"outline"}>
              <User2 />
              <p>{auth.user?.name}</p>
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end">
            <DropdownMenuItem>
              <Link href="/account">My Account</Link>
            </DropdownMenuItem>
            <DropdownMenuSeparator />
            <DropdownMenuItem>Logout</DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      </MaxWidthWrapper>
    </nav>
  );
}
