"use client";

import { useMemo } from "react";
import { useLocalStorageString } from "@/lib/storage";

const LIKES_STORAGE_KEY = "techstore_likes_v1";

interface LikeButtonProps {
  productId: number;
}

function parseLikedIds(raw: string | null): number[] {
  if (!raw) return [];
  try {
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed)
      ? parsed.filter((id): id is number => typeof id === "number")
      : [];
  } catch {
    return [];
  }
}

export default function LikeButton({ productId }: LikeButtonProps) {
  const [storedLikes, setStoredLikes] = useLocalStorageString(LIKES_STORAGE_KEY);

  const likedIds = useMemo(() => parseLikedIds(storedLikes), [storedLikes]);
  const liked = likedIds.includes(productId);

  const handleToggle = (e: React.MouseEvent<HTMLButtonElement>) => {
    e.preventDefault();
    e.stopPropagation();

    const nextIds = liked
      ? likedIds.filter((id) => id !== productId)
      : [...likedIds, productId];

    setStoredLikes(JSON.stringify(nextIds));
  };

  return (
    <button
      type="button"
      aria-pressed={liked}
      onClick={handleToggle}
      className={`inline-flex items-center gap-1.5 rounded-lg px-3.5 py-2 text-sm font-medium transition-colors cursor-pointer ${
        liked
          ? "bg-rose-600 text-white hover:bg-rose-500"
          : "bg-slate-700 text-slate-200 hover:bg-slate-600"
      }`}
    >
      <span aria-hidden="true">{liked ? "♥" : "♡"}</span>
      <span>{liked ? "Liked" : "Like"}</span>
    </button>
  );
}
