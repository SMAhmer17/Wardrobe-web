"use client";

import * as React from "react";
import { useRouter } from "next/navigation";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { SingleImageUpload } from "@/components/admin/single-image-upload";
import { useBannerStore } from "@/lib/banner-store";
import type { Banner } from "@/lib/banner-store";

export function BannerForm({
  mode,
  banner,
}: {
  mode: "create" | "edit";
  banner?: Banner;
}) {
  const router = useRouter();
  const addBanner = useBannerStore((state) => state.addBanner);
  const updateBanner = useBannerStore((state) => state.updateBanner);
  const [image, setImage] = React.useState<string | undefined>(banner?.image);
  const [submitting, setSubmitting] = React.useState(false);

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setSubmitting(true);
    const formData = new FormData(e.currentTarget);

    const payload = {
      badge: String(formData.get("badge") ?? "").trim(),
      heading: String(formData.get("heading") ?? "").trim(),
      highlight: String(formData.get("highlight") ?? "").trim(),
      body: String(formData.get("body") ?? "").trim(),
      cta: String(formData.get("cta") ?? "").trim(),
      href: String(formData.get("href") ?? "/").trim(),
      image,
    };

    try {
      if (mode === "create") {
        await addBanner(payload);
        toast.success("Banner created.");
      } else if (banner) {
        await updateBanner(banner.id, payload);
        toast.success("Banner updated.");
      }
      router.push("/admin/banners");
    } catch (error) {
      toast.error(
        error instanceof Error ? error.message : "Could not save banner."
      );
      setSubmitting(false);
    }
  }

  return (
    <form onSubmit={handleSubmit} className="max-w-2xl space-y-6">
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <div className="space-y-2 sm:col-span-2">
          <Label>Banner Image</Label>
          <SingleImageUpload image={image} onChange={setImage} />
        </div>

        <div className="space-y-2 sm:col-span-2">
          <Label htmlFor="badge">
            Badge{" "}
            {image && (
              <span className="font-normal text-muted-foreground">
                (hidden while an image is set)
              </span>
            )}
          </Label>
          <Input
            id="badge"
            name="badge"
            placeholder="New Season"
            defaultValue={banner?.badge}
          />
        </div>

        <div className="space-y-2">
          <Label htmlFor="heading">Heading</Label>
          <Input
            id="heading"
            name="heading"
            placeholder="Modern clothing,"
            defaultValue={banner?.heading}
          />
        </div>

        <div className="space-y-2">
          <Label htmlFor="highlight">Highlight (gradient word)</Label>
          <Input
            id="highlight"
            name="highlight"
            placeholder="delivered."
            defaultValue={banner?.highlight}
          />
        </div>

        <div className="space-y-2 sm:col-span-2">
          <Label htmlFor="body">Body text</Label>
          <Textarea
            id="body"
            name="body"
            rows={3}
            defaultValue={banner?.body}
          />
        </div>

        <div className="space-y-2">
          <Label htmlFor="cta">Button label</Label>
          <Input
            id="cta"
            name="cta"
            placeholder="Shop New Arrivals"
            defaultValue={banner?.cta}
            required
          />
        </div>

        <div className="space-y-2">
          <Label htmlFor="href">Button link</Label>
          <Input
            id="href"
            name="href"
            placeholder="/category/new-arrivals"
            defaultValue={banner?.href}
            required
          />
        </div>
      </div>

      <div className="flex items-center gap-3">
        <Button type="submit" disabled={submitting}>
          {submitting
            ? "Saving…"
            : mode === "create"
              ? "Create Banner"
              : "Save Changes"}
        </Button>
        <Button type="button" variant="outline" onClick={() => router.back()}>
          Cancel
        </Button>
      </div>
    </form>
  );
}
