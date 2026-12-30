"use client";

import { useRef, useState } from "react";
import { Upload, ImageIcon } from "lucide-react";
import { Button } from "@/components/ui/button";
import { uploadService } from "@/services";
import { notify } from "@/lib/toast";

interface AvatarUploadProps {
  value: string;
  onChange: (url: string) => void;
  label?: string;
}

export function AvatarUpload({ value, onChange, label = "Upload Avatar" }: AvatarUploadProps) {
  const inputRef = useRef<HTMLInputElement>(null);
  const [uploading, setUploading] = useState(false);

  const handleFile = async (file?: File) => {
    if (!file) return;
    if (!file.type.startsWith("image/")) {
      notify.error(new Error("Please select an image file."));
      return;
    }
    if (file.size > 5 * 1024 * 1024) {
      notify.error(new Error("Image must be smaller than 5MB."));
      return;
    }
    setUploading(true);
    try {
      const dataUrl = await new Promise<string>((resolve, reject) => {
        const reader = new FileReader();
        reader.onload = () => resolve(String(reader.result));
        reader.onerror = () => reject(new Error("Could not read the image file."));
        reader.readAsDataURL(file);
      });
      const response = await uploadService.uploadAvatar(dataUrl);
      onChange(response.data.url);
      notify.success("Avatar uploaded successfully!");
    } catch (err: any) {
      notify.error(err, "Avatar upload failed. You can paste an image URL instead.");
    } finally {
      setUploading(false);
      if (inputRef.current) inputRef.current.value = "";
    }
  };

  return (
    <div className="space-y-2">
      <div className="flex items-center gap-3">
        {value ? (
          <img
            src={value}
            alt="Avatar preview"
            className="h-11 w-11 rounded-full object-cover border border-[var(--border)]"
          />
        ) : (
          <div className="h-11 w-11 rounded-full bg-[var(--emerald-green)]/15 flex items-center justify-center text-[var(--emerald-green)]">
            <ImageIcon className="h-5 w-5" />
          </div>
        )}
        <input
          ref={inputRef}
          type="file"
          accept="image/*"
          aria-label="Choose avatar image"
          className="sr-only"
          onChange={(e) => handleFile(e.target.files?.[0])}
        />
        <Button
          type="button"
          variant="outline"
          size="sm"
          disabled={uploading}
          onClick={() => inputRef.current?.click()}
        >
          <Upload className="h-3.5 w-3.5" />
          {uploading ? "Uploading..." : label}
        </Button>
      </div>
      <p className="text-xs text-[var(--muted-gray)]">
        Uploads via ImageBB (max 5MB), or paste a public URL above.
      </p>
    </div>
  );
}
