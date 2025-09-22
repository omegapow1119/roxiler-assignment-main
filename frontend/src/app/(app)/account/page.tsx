"use client";

import Back from "@/components/back";
import MaxWidthWrapper from "@/components/max-width-wrapper";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import UpdatePasswordDialog from "@/components/update-password-dialog";
import { useAuth } from "@/context/auth-context";
import React, { useState } from "react";

export default function Account() {
  const auth = useAuth();
  const [open, setOpen] = useState(false);

  return (
    <MaxWidthWrapper>
      <UpdatePasswordDialog open={open} onOpenChange={setOpen} />
      <Back />
      <h1 className="text-xl font-bold">Account Settings</h1>
      <h2 className="text-muted-foreground mt-1">
        View your account settings and update your password.
      </h2>
      <section className="space-y-6 mt-8">
        <div className="space-y-2">
          <Label>Name</Label>
          <Input readOnly value={auth.user?.name} />
        </div>
        <div className="space-y-2">
          <Label>Email</Label>
          <Input readOnly value={auth.user?.email} />
        </div>
        <div className="space-y-2">
          <Label>Address</Label>
          <Textarea
            className="resize-none"
            readOnly
            value={auth.user?.address}
          />
        </div>
        <Button variant="outline" onClick={() => setOpen(true)}>
          Update Password
        </Button>
      </section>
    </MaxWidthWrapper>
  );
}
