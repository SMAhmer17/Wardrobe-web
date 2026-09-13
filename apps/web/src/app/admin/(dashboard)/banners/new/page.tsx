import { BannerForm } from "@/components/admin/banner-form";

export default function NewBannerPage() {
  return (
    <div>
      <h1 className="text-2xl font-bold tracking-tight">New Banner</h1>
      <p className="mt-1 text-sm text-muted-foreground">
        Adds a new slide to the homepage hero carousel immediately.
      </p>
      <div className="mt-6">
        <BannerForm mode="create" />
      </div>
    </div>
  );
}
