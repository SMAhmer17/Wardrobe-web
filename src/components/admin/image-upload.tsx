"use client";

import * as React from "react";
import { ImagePlus, X, Star } from "lucide-react";
import { toast } from "sonner";
import { cn } from "@/lib/utils";

const MAX_IMAGES = 6;
const MAX_FILE_SIZE = 3 * 1024 * 1024; // 3MB

function readAsDataUrl(file: File) {
  return new Promise<string>((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(reader.result as string);
    reader.onerror = reject;
    reader.readAsDataURL(file);
  });
}

export function ImageUpload({
  images,
  onChange,
}: {
  images: string[];
  onChange: (images: string[]) => void;
}) {
  const inputRef = React.useRef<HTMLInputElement>(null);

  async function handleFiles(fileList: FileList | null) {
    if (!fileList || fileList.length === 0) return;
    const files = Array.from(fileList);
    const remaining = MAX_IMAGES - images.length;

    if (remaining <= 0) {
      toast.error(`You can add up to ${MAX_IMAGES} images.`);
      return;
    }

    const accepted: File[] = [];
    for (const file of files) {
      if (!file.type.startsWith("image/")) {
        toast.error(`${file.name} isn't an image.`);
        continue;
      }
      if (file.size > MAX_FILE_SIZE) {
        toast.error(`${file.name} is too large (max 3MB).`);
        continue;
      }
      accepted.push(file);
    }

    const toAdd = accepted.slice(0, remaining);
    if (accepted.length > toAdd.length) {
      toast.error(`Only ${MAX_IMAGES} images allowed — some weren't added.`);
    }

    const dataUrls = await Promise.all(toAdd.map(readAsDataUrl));
    onChange([...images, ...dataUrls]);
  }

  function handleRemove(index: number) {
    onChange(images.filter((_, i) => i !== index));
  }

  function handleSetThumbnail(index: number) {
    if (index === 0) return;
    const next = [...images];
    const [chosen] = next.splice(index, 1);
    next.unshift(chosen);
    onChange(next);
  }

  return (
    <div>
      <div className="grid grid-cols-3 gap-3 sm:grid-cols-4">
        {images.map((src, i) => (
          <div
            key={i}
            className="group relative aspect-square overflow-hidden rounded-lg border border-border/60"
          >
            {/* eslint-disable-next-line @next/next/no-img-element -- data URLs from local uploads, not optimizable by next/image */}
            <img src={src} alt="" className="size-full object-cover" />

            {i === 0 ? (
              <span className="absolute bottom-1 left-1 flex items-center gap-1 rounded-full bg-background/90 px-2 py-0.5 text-[10px] font-medium shadow-sm">
                <Star className="size-3 fill-primary text-primary" />
                Thumbnail
              </span>
            ) : (
              <button
                type="button"
                onClick={() => handleSetThumbnail(i)}
                className="absolute bottom-1 left-1 flex items-center gap-1 rounded-full bg-background/90 px-2 py-0.5 text-[10px] font-medium opacity-0 shadow-sm transition-opacity group-hover:opacity-100"
              >
                <Star className="size-3" />
                Set as thumbnail
              </button>
            )}

            <button
              type="button"
              onClick={() => handleRemove(i)}
              aria-label="Remove image"
              className="absolute top-1 right-1 flex size-6 items-center justify-center rounded-full bg-background/90 text-foreground shadow-sm transition-opacity"
            >
              <X className="size-3.5" />
            </button>
          </div>
        ))}

        {images.length < MAX_IMAGES && (
          <button
            type="button"
            onClick={() => inputRef.current?.click()}
            className={cn(
              "flex aspect-square flex-col items-center justify-center gap-1 rounded-lg border border-dashed border-border text-muted-foreground transition-colors hover:border-primary hover:text-primary"
            )}
          >
            <ImagePlus className="size-5" />
            <span className="text-xs">Add Image</span>
          </button>
        )}
      </div>

      <input
        ref={inputRef}
        type="file"
        accept="image/*"
        multiple
        className="hidden"
        onChange={(e) => {
          handleFiles(e.target.files);
          e.target.value = "";
        }}
      />

      <p className="mt-2 text-xs text-muted-foreground">
        {images.length}/{MAX_IMAGES} images · JPG or PNG, up to 3MB each. The
        first image is used as the thumbnail across the store. Stored locally
        for this demo — real image hosting connects once the backend is
        wired up.
      </p>
    </div>
  );
}
