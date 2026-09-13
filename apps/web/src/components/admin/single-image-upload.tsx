"use client";

import * as React from "react";
import { ImagePlus, X, Loader2 } from "lucide-react";
import { toast } from "sonner";
import { apiFetch } from "@/lib/api";

const MAX_FILE_SIZE = 3 * 1024 * 1024; // 3MB

async function uploadFile(file: File) {
  const formData = new FormData();
  formData.append("file", file);
  const { url } = await apiFetch<{ url: string }>("/uploads", {
    method: "POST",
    body: formData,
  });
  return url;
}

export function SingleImageUpload({
  image,
  onChange,
}: {
  image: string | undefined;
  onChange: (image: string | undefined) => void;
}) {
  const inputRef = React.useRef<HTMLInputElement>(null);
  const [uploading, setUploading] = React.useState(false);

  async function handleFile(fileList: FileList | null) {
    const file = fileList?.[0];
    if (!file) return;

    if (!file.type.startsWith("image/")) {
      toast.error(`${file.name} isn't an image.`);
      return;
    }
    if (file.size > MAX_FILE_SIZE) {
      toast.error(`${file.name} is too large (max 3MB).`);
      return;
    }

    setUploading(true);
    try {
      onChange(await uploadFile(file));
    } catch (error) {
      toast.error(
        error instanceof Error ? error.message : "Could not upload image."
      );
    } finally {
      setUploading(false);
    }
  }

  return (
    <div>
      {image ? (
        <div className="relative aspect-16/7 w-full max-w-md overflow-hidden rounded-lg border border-border/60">
          {/* eslint-disable-next-line @next/next/no-img-element -- uploaded photo URL, not optimizable by next/image */}
          <img src={image} alt="" className="size-full object-cover" />
          <button
            type="button"
            onClick={() => onChange(undefined)}
            aria-label="Remove image"
            className="absolute top-1 right-1 flex size-6 items-center justify-center rounded-full bg-background/90 text-foreground shadow-sm"
          >
            <X className="size-3.5" />
          </button>
        </div>
      ) : (
        <button
          type="button"
          onClick={() => inputRef.current?.click()}
          disabled={uploading}
          className="flex aspect-16/7 w-full max-w-md flex-col items-center justify-center gap-1 rounded-lg border border-dashed border-border text-muted-foreground transition-colors hover:border-primary hover:text-primary disabled:opacity-50"
        >
          {uploading ? (
            <Loader2 className="size-5 animate-spin" />
          ) : (
            <ImagePlus className="size-5" />
          )}
          <span className="text-xs">
            {uploading ? "Uploading…" : "Add Image"}
          </span>
        </button>
      )}

      <input
        ref={inputRef}
        type="file"
        accept="image/*"
        className="hidden"
        onChange={(e) => {
          handleFile(e.target.files);
          e.target.value = "";
        }}
      />

      <p className="mt-2 text-xs text-muted-foreground">
        Optional. When set, this image replaces the badge/heading/body text
        on the slide entirely. JPG or PNG, up to 3MB.
      </p>
    </div>
  );
}
