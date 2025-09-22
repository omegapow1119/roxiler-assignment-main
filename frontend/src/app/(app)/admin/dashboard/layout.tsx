import MaxWidthWrapper from "@/components/max-width-wrapper";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";
import Link from "next/link";

export default function AdminDashboardLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <MaxWidthWrapper className="space-y-4">
      <h1 className="text-xl font-bold mb-[1em]">Welcome System Admin</h1>
      <section className="grid grid-cols-3 gap-4">
        <Card>
          <CardHeader>
            <CardTitle>Total Users</CardTitle>
            <CardDescription>Active users on the platform</CardDescription>
          </CardHeader>
          <CardContent className="grid grid-cols-2">
            <p className="font-semibold text-2xl">4</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader>
            <CardTitle>Total Stores</CardTitle>
            <CardDescription>Active stores on the platform</CardDescription>
          </CardHeader>
          <CardContent className="grid grid-cols-2">
            <p className="font-semibold text-2xl">4</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader>
            <CardTitle>Total Ratings</CardTitle>
            <CardDescription>Total ratings submitted by users</CardDescription>
          </CardHeader>
          <CardContent className="grid grid-cols-2">
            <p className="font-semibold text-2xl">4</p>
          </CardContent>
        </Card>
      </section>
      <section className="mt-6">
        <Tabs defaultValue="users" className="w-[500px]">
          <TabsList>
            <TabsTrigger value="users" asChild>
              <Link href="/admin/dashboard/users">Users</Link>
            </TabsTrigger>
            <TabsTrigger value="stores" asChild>
              <Link href="/admin/dashboard/stores">Stores</Link>
            </TabsTrigger>
          </TabsList>
        </Tabs>
        <div className="mt-4">{children}</div>
      </section>
    </MaxWidthWrapper>
  );
}
