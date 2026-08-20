"use client";

import Link from "next/link";
import { useParams } from "next/navigation";
import { Button } from "@/components/ui/button";
import { BannerForm } from "@/components/admin/banner-form";
import { useBannerById } from "@/lib/banner-store";

export default function EditBannerPage() {
  const params = useParams<{ id: string }>();
  const banner = useBannerById(params.id);

  if (!banner) {
    return (
      <div>
        <h1 className="text-2xl font-bold tracking-tight">Banner not found</h1>
        <p className="mt-1 text-sm text-muted-foreground">
          It may have been deleted.
        </p>
        <Button className="mt-6" asChild>
          <Link href="/admin/banners">Back to Banners</Link>
        </Button>
      </div>
    );
  }

  return (
    <div>
      <h1 className="text-2xl font-bold tracking-tight">Edit Banner</h1>
      <p className="mt-1 text-sm text-muted-foreground">
        {banner.heading} {banner.highlight}
      </p>
      <div className="mt-6">
        <BannerForm mode="edit" banner={banner} />
      </div>
    </div>
  );
}
