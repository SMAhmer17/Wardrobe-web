"use client";

import Link from "next/link";
import { toast } from "sonner";
import { Pencil, Trash2, Plus, ArrowUp, ArrowDown } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@/components/ui/alert-dialog";
import { useBanners, useBannerStore } from "@/lib/banner-store";

export default function AdminBannersPage() {
  const banners = useBanners();
  const deleteBanner = useBannerStore((state) => state.deleteBanner);
  const moveBanner = useBannerStore((state) => state.moveBanner);

  async function handleDelete(id: string, heading: string) {
    try {
      await deleteBanner(id);
      toast.success(`"${heading}" banner deleted.`);
    } catch (error) {
      toast.error(
        error instanceof Error ? error.message : "Could not delete banner."
      );
    }
  }

  async function handleMove(id: string, direction: "up" | "down") {
    try {
      await moveBanner(id, direction);
    } catch (error) {
      toast.error(
        error instanceof Error ? error.message : "Could not reorder banners."
      );
    }
  }

  return (
    <div>
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold tracking-tight">Banners</h1>
          <p className="mt-1 text-sm text-muted-foreground">
            {banners.length} {banners.length === 1 ? "slide" : "slides"} in
            the homepage hero carousel
          </p>
        </div>
        <Button asChild>
          <Link href="/admin/banners/new">
            <Plus className="size-4" />
            New Banner
          </Link>
        </Button>
      </div>

      <div className="mt-6 space-y-3">
        {banners.length === 0 ? (
          <p className="py-10 text-center text-muted-foreground">
            No banners yet. The homepage hero will be hidden until you add
            one.
          </p>
        ) : (
          banners.map((banner, i) => (
            <Card key={banner.id}>
              <CardContent className="flex flex-wrap items-center gap-4">
                <div className="flex flex-col gap-1">
                  <Button
                    variant="outline"
                    size="icon-xs"
                    aria-label="Move up"
                    disabled={i === 0}
                    onClick={() => handleMove(banner.id, "up")}
                  >
                    <ArrowUp className="size-3" />
                  </Button>
                  <Button
                    variant="outline"
                    size="icon-xs"
                    aria-label="Move down"
                    disabled={i === banners.length - 1}
                    onClick={() => handleMove(banner.id, "down")}
                  >
                    <ArrowDown className="size-3" />
                  </Button>
                </div>

                {banner.image && (
                  // eslint-disable-next-line @next/next/no-img-element -- data URL from local upload, not optimizable by next/image
                  <img
                    src={banner.image}
                    alt=""
                    className="h-14 w-24 shrink-0 rounded-md object-cover"
                  />
                )}

                <div className="min-w-0 flex-1">
                  {banner.image ? (
                    <p className="text-sm text-muted-foreground">
                      Image banner (text hidden on the live slide)
                    </p>
                  ) : (
                    <>
                      <Badge className="gradient-warm border-0 text-white">
                        {banner.badge}
                      </Badge>
                      <p className="mt-1 truncate font-medium">
                        {banner.heading} {banner.highlight}
                      </p>
                    </>
                  )}
                  <p className="truncate text-sm text-muted-foreground">
                    {banner.cta} → {banner.href}
                  </p>
                </div>

                <div className="flex items-center gap-1">
                  <Button
                    variant="ghost"
                    size="icon-sm"
                    aria-label={`Edit ${banner.heading}`}
                    asChild
                  >
                    <Link href={`/admin/banners/${banner.id}/edit`}>
                      <Pencil className="size-4" />
                    </Link>
                  </Button>
                  <AlertDialog>
                    <AlertDialogTrigger asChild>
                      <Button
                        variant="ghost"
                        size="icon-sm"
                        aria-label={`Delete ${banner.heading}`}
                        className="text-muted-foreground hover:text-primary"
                      >
                        <Trash2 className="size-4" />
                      </Button>
                    </AlertDialogTrigger>
                    <AlertDialogContent>
                      <AlertDialogHeader>
                        <AlertDialogTitle>
                          Delete this banner?
                        </AlertDialogTitle>
                        <AlertDialogDescription>
                          This removes the slide from the homepage hero
                          carousel immediately. This can&apos;t be undone.
                        </AlertDialogDescription>
                      </AlertDialogHeader>
                      <AlertDialogFooter>
                        <AlertDialogCancel>Cancel</AlertDialogCancel>
                        <AlertDialogAction
                          onClick={() =>
                            handleDelete(banner.id, banner.heading)
                          }
                        >
                          Delete
                        </AlertDialogAction>
                      </AlertDialogFooter>
                    </AlertDialogContent>
                  </AlertDialog>
                </div>
              </CardContent>
            </Card>
          ))
        )}
      </div>
    </div>
  );
}
