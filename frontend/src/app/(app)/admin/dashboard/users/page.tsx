import {
  Card,
  CardAction,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { columns, User } from "./columns";
import { DataTable } from "./data-table";
import { fetcher } from "@/lib/utils";
import { API_URL } from "@/env";
import { cookies } from "next/headers";
import { Button } from "@/components/ui/button";
import { Plus } from "lucide-react";
import AddUserDialog from "@/components/add-user-dialog";

async function getData(q: string): Promise<User[]> {
  const cookieStore = await cookies();
  const accessToken = cookieStore.get("accessToken")?.value;
  const { data, error } = await fetcher(`${API_URL}/user/search?q=` + q, {
    headers: {
      Authorization: `Bearer ${accessToken}`,
      "Content-Type": "application/json",
    },
  });
  if (error) {
    console.error("Error fetching users:", error);
    return [];
  }
  return data;
}

export default async function Users() {
  const data = await getData("");
  return (
    <Card className="mb-8">
      <CardHeader>
        <CardTitle className="text-xl">User Management</CardTitle>
        <CardDescription className="hidden">
          Manage users on the platform
        </CardDescription>
        <CardAction>
          <AddUserDialog />
        </CardAction>
      </CardHeader>
      <CardContent>
        <DataTable columns={columns} data={data} />
      </CardContent>
    </Card>
  );
}
