"use client";

import MaxWidthWrapper from "@/components/max-width-wrapper";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { useAuth } from "@/context/auth-context";
import { API_URL } from "@/env";
import { fetcher } from "@/lib/utils";
import { MapPin, Search, Star } from "lucide-react";
import { useEffect, useState } from "react";

export default function Home() {
  const auth = useAuth();
  const [search, setSearch] = useState("");
  const [stores, setStores] = useState<any[]>([]);

  useEffect(() => {
    const fetchStores = async () => {
      const { data, error } = await fetcher(
        `${API_URL}/stores/search?q=${search}`
      );
      if (error) {
        console.error(error);
      } else {
        console.log(data);
        setStores(data.data);
      }
    };

    const timeout = setTimeout(() => {
      fetchStores();
    }, 300); // Debounce by 300ms

    return () => {
      clearTimeout(timeout);
    };
  }, [search]);

  return (
    <MaxWidthWrapper className="space-y-4">
      <h1 className="text-xl font-bold mb-[1em]">Welcome {auth.user?.name}</h1>
      <Card>
        <CardHeader>
          <CardTitle>Your Activity</CardTitle>
          <CardDescription>
            View and manage your recent activity
          </CardDescription>
        </CardHeader>
        <CardContent className="grid grid-cols-2">
          <div className="flex items-center gap-2">
            <Star size={20} /> <p>Ratings: 2</p>
          </div>
          <div className="flex items-center gap-2">
            <MapPin size={20} /> <p>Address: {auth.user?.address}</p>
          </div>
        </CardContent>
      </Card>
      <section className="space-y-4 mt-8">
        <h2 className="text-xl font-bold mb-[1em]">Browse Stores</h2>
        <form className="flex relative">
          <Input
            type="search"
            placeholder="Search stores..."
            className="pl-8"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
          <Search
            size={20}
            className="absolute left-2 top-1/2 transform -translate-y-1/2 text-muted-foreground"
          />
        </form>
        {stores.length === 0 ? (
          <p className="text-muted-foreground text-center">No stores found.</p>
        ) : (
          <div className="grid grid-cols-3 gap-4">
            {stores.map((store) => (
              <Card key={store.id}>
                <CardHeader>
                  <CardTitle>{store.name}</CardTitle>
                  <CardDescription>{store.description}</CardDescription>
                </CardHeader>
                <CardContent>
                  <p>Location: {store.location}</p>
                  <p>Rating: {store.rating}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        )}
      </section>
    </MaxWidthWrapper>
  );
}
