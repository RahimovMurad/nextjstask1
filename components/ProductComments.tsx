"use client";

import { useMemo, useState } from "react";
import {
  COMMENTS_STORAGE_KEY,
  ProductComment,
  parseCommentsStore,
} from "@/lib/products";
import { useLocalStorageString } from "@/lib/storage";

interface ProductCommentsProps {
  productId: number;
  productName: string;
  defaultComments: ProductComment[];
}

type CommentSort = "newest" | "highest-score" | "highest-rating";

function formatDate(isoDate: string): string {
  const date = new Date(isoDate);
  if (Number.isNaN(date.getTime())) return "";
  return date.toLocaleDateString("en-US", {
    year: "numeric",
    month: "short",
    day: "numeric",
  });
}

function getCommentAverageScore(comment: ProductComment): number {
  return comment.scoreCount > 0 ? comment.scoreTotal / comment.scoreCount : 0;
}

export default function ProductComments({
  productId,
  productName,
  defaultComments,
}: ProductCommentsProps) {
  const [rawComments, setRawComments] =
    useLocalStorageString(COMMENTS_STORAGE_KEY);

  const [author, setAuthor] = useState("");
  const [rating, setRating] = useState(5);
  const [hoverRating, setHoverRating] = useState<number | null>(null);
  const [text, setText] = useState("");
  const [sortBy, setSortBy] = useState<CommentSort>("newest");
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [successMessage, setSuccessMessage] = useState<string | null>(null);

  const commentsStore = useMemo(
    () => parseCommentsStore(rawComments),
    [rawComments]
  );

  const productComments = useMemo(
    () => commentsStore[productId] ?? defaultComments,
    [commentsStore, productId, defaultComments]
  );

  const saveProductComments = (nextList: ProductComment[]) => {
    const nextStore = {
      ...commentsStore,
      [productId]: nextList,
    };
    setRawComments(JSON.stringify(nextStore));
  };

  const averageProductRating = useMemo(() => {
    if (productComments.length === 0) return 0;
    const total = productComments.reduce((sum, item) => sum + item.rating, 0);
    return total / productComments.length;
  }, [productComments]);

  const sortedComments = useMemo(() => {
    const copy = [...productComments];
    if (sortBy === "highest-score") {
      copy.sort((a, b) => {
        const diff = getCommentAverageScore(b) - getCommentAverageScore(a);
        if (diff !== 0) return diff;
        return b.scoreTotal - a.scoreTotal;
      });
    } else if (sortBy === "highest-rating") {
      copy.sort((a, b) => b.rating - a.rating);
    } else {
      copy.sort(
        (a, b) =>
          new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
      );
    }
    return copy;
  }, [productComments, sortBy]);

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setErrorMessage(null);
    setSuccessMessage(null);

    const trimmedAuthor = author.trim();
    const trimmedText = text.trim();

    if (!trimmedAuthor) {
      setErrorMessage("Please enter your name before submitting a comment.");
      return;
    }

    if (trimmedText.length < 3) {
      setErrorMessage("Please write a comment of at least 3 characters.");
      return;
    }

    const newComment: ProductComment = {
      id: `user-${Date.now()}`,
      productId,
      author: trimmedAuthor,
      text: trimmedText,
      rating,
      createdAt: new Date().toISOString(),
      scoreTotal: 0,
      scoreCount: 0,
    };

    saveProductComments([newComment, ...productComments]);
    setAuthor("");
    setText("");
    setRating(5);
    setSuccessMessage("Your comment has been published!");
  };

  const handleScoreComment = (commentId: string, score: number) => {
    const nextList = productComments.map((comment) => {
      if (comment.id !== commentId) return comment;

      const prevScore = comment.userGivenScore;
      if (prevScore === undefined) {
        return {
          ...comment,
          scoreTotal: comment.scoreTotal + score,
          scoreCount: comment.scoreCount + 1,
          userGivenScore: score,
        };
      }

      if (prevScore === score) {
        return {
          ...comment,
          scoreTotal: Math.max(0, comment.scoreTotal - prevScore),
          scoreCount: Math.max(0, comment.scoreCount - 1),
          userGivenScore: undefined,
        };
      }

      return {
        ...comment,
        scoreTotal: comment.scoreTotal - prevScore + score,
        userGivenScore: score,
      };
    });

    saveProductComments(nextList);
  };

  const handleDeleteComment = (commentId: string) => {
    const nextList = productComments.filter((item) => item.id !== commentId);
    saveProductComments(nextList);
  };

  const activeStars = hoverRating ?? rating;

  return (
    <section
      aria-labelledby="comments-heading"
      className="mt-12 rounded-2xl border border-slate-800 bg-slate-900/70 p-6 sm:p-8"
    >
      <div className="flex flex-col justify-between gap-4 border-b border-slate-800 pb-6 sm:flex-row sm:items-center">
        <div>
          <h2 id="comments-heading" className="text-2xl font-bold text-white">
            Customer Comments &amp; Scores
          </h2>
          <p className="mt-1 text-sm text-slate-400">
            Share your thoughts on {productName} and score helpful comments from
            1 to 5 points.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-4">
          <div className="flex items-center gap-2 rounded-xl border border-slate-700 bg-slate-800 px-4 py-2">
            <span className="text-lg text-amber-400" aria-hidden="true">
              ★
            </span>
            <div>
              <div className="text-sm font-bold text-white">
                {averageProductRating > 0
                  ? `${averageProductRating.toFixed(1)} / 5`
                  : "No ratings yet"}
              </div>
              <div className="text-xs text-slate-400">
                {productComments.length}{" "}
                {productComments.length === 1 ? "comment" : "comments"}
              </div>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <label htmlFor="comment-sort" className="text-xs text-slate-400">
              Sort by:
            </label>
            <select
              id="comment-sort"
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value as CommentSort)}
              className="rounded-lg border border-slate-700 bg-slate-800 px-3 py-2 text-xs text-white focus:border-blue-500 focus:outline-none"
            >
              <option value="newest">Newest</option>
              <option value="highest-score">Highest Comment Score</option>
              <option value="highest-rating">Highest Product Rating</option>
            </select>
          </div>
        </div>
      </div>

      <form
        onSubmit={handleSubmit}
        noValidate
        className="mt-6 rounded-2xl border border-slate-800 bg-slate-800/50 p-5"
      >
        <h3 className="text-lg font-semibold text-white">Write a Comment</h3>

        {errorMessage && (
          <div
            role="alert"
            className="mt-3 rounded-xl border border-rose-500/40 bg-rose-500/10 px-4 py-2.5 text-sm text-rose-300"
          >
            {errorMessage}
          </div>
        )}

        {successMessage && (
          <div
            role="status"
            className="mt-3 rounded-xl border border-emerald-500/40 bg-emerald-500/10 px-4 py-2.5 text-sm text-emerald-300"
          >
            {successMessage}
          </div>
        )}

        <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2">
          <div>
            <label
              htmlFor="comment-author"
              className="mb-1.5 block text-sm font-medium text-slate-300"
            >
              Your Name
            </label>
            <input
              id="comment-author"
              type="text"
              required
              value={author}
              onChange={(e) => setAuthor(e.target.value)}
              placeholder="e.g. Elvin Mammadov"
              className="w-full rounded-xl border border-slate-700 bg-slate-900 px-4 py-2.5 text-sm text-white placeholder-slate-500 focus:border-blue-500 focus:outline-none focus:ring-1 focus:ring-blue-500"
            />
          </div>

          <div>
            <span className="mb-1.5 block text-sm font-medium text-slate-300">
              Product Rating
            </span>
            <div className="flex items-center gap-1.5 rounded-xl border border-slate-700 bg-slate-900 px-3 py-2">
              {[1, 2, 3, 4, 5].map((star) => (
                <button
                  key={star}
                  type="button"
                  aria-label={`Rate ${star} out of 5 stars`}
                  onClick={() => setRating(star)}
                  onMouseEnter={() => setHoverRating(star)}
                  onMouseLeave={() => setHoverRating(null)}
                  className={`text-xl leading-none transition-transform hover:scale-110 cursor-pointer ${
                    star <= activeStars ? "text-amber-400" : "text-slate-600"
                  }`}
                >
                  ★
                </button>
              ))}
              <span className="ml-2 text-xs font-medium text-slate-300">
                {rating} / 5
              </span>
            </div>
          </div>
        </div>

        <div className="mt-4">
          <label
            htmlFor="comment-text"
            className="mb-1.5 block text-sm font-medium text-slate-300"
          >
            Your Comment
          </label>
          <textarea
            id="comment-text"
            required
            rows={3}
            value={text}
            onChange={(e) => setText(e.target.value)}
            placeholder="Share what you liked, performance impressions, or tips..."
            className="w-full rounded-xl border border-slate-700 bg-slate-900 px-4 py-3 text-sm text-white placeholder-slate-500 focus:border-blue-500 focus:outline-none focus:ring-1 focus:ring-blue-500"
          />
        </div>

        <div className="mt-4 flex justify-end">
          <button
            type="submit"
            className="rounded-xl bg-blue-600 px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-blue-500 cursor-pointer"
          >
            Post Comment
          </button>
        </div>
      </form>

      <div className="mt-8 space-y-4">
        {sortedComments.length === 0 ? (
          <div className="rounded-2xl border border-dashed border-slate-700 p-8 text-center text-sm text-slate-400">
            No comments yet. Be the first to review {productName}!
          </div>
        ) : (
          sortedComments.map((comment) => {
            const avgScore = getCommentAverageScore(comment);
            const isUserCreated = comment.id.startsWith("user-");
            const initial = comment.author.trim().charAt(0).toUpperCase() || "?";

            return (
              <article
                key={comment.id}
                className="rounded-2xl border border-slate-800 bg-slate-800/60 p-5"
              >
                <div className="flex flex-wrap items-start justify-between gap-3">
                  <div className="flex items-center gap-3">
                    <div
                      aria-hidden="true"
                      className="flex h-10 w-10 items-center justify-center rounded-full bg-blue-500/20 font-bold text-blue-300 ring-1 ring-blue-500/30"
                    >
                      {initial}
                    </div>
                    <div>
                      <div className="font-semibold text-white">
                        {comment.author}
                      </div>
                      <div className="text-xs text-slate-400">
                        {formatDate(comment.createdAt)}
                      </div>
                    </div>
                  </div>

                  <div className="flex items-center gap-3">
                    <div
                      aria-label={`Product rating ${comment.rating} out of 5`}
                      className="inline-flex items-center gap-1 rounded-lg bg-slate-900 px-2.5 py-1 text-xs font-medium text-amber-400"
                    >
                      <span>{"★".repeat(comment.rating)}</span>
                      <span className="text-slate-600">
                        {"★".repeat(Math.max(0, 5 - comment.rating))}
                      </span>
                      <span className="ml-1 text-slate-300">
                        {comment.rating}/5
                      </span>
                    </div>

                    {isUserCreated && (
                      <button
                        type="button"
                        onClick={() => handleDeleteComment(comment.id)}
                        className="rounded-lg border border-rose-500/30 bg-rose-500/10 px-2.5 py-1 text-xs font-medium text-rose-300 transition-colors hover:bg-rose-500/20 cursor-pointer"
                      >
                        Delete
                      </button>
                    )}
                  </div>
                </div>

                <p className="mt-3 text-sm leading-relaxed text-slate-200">
                  {comment.text}
                </p>

                <div className="mt-4 flex flex-col justify-between gap-3 border-t border-slate-700/70 pt-3 sm:flex-row sm:items-center">
                  <div className="flex flex-wrap items-center gap-2 text-xs text-slate-300">
                    <span className="rounded-md bg-amber-500/15 px-2.5 py-1 font-semibold text-amber-300">
                      Comment Score:{" "}
                      {comment.scoreCount > 0 ? avgScore.toFixed(1) : "0.0"} / 5
                    </span>
                    <span className="text-slate-400">
                      {comment.scoreTotal} pts • {comment.scoreCount}{" "}
                      {comment.scoreCount === 1 ? "vote" : "votes"}
                    </span>
                    {comment.userGivenScore !== undefined && (
                      <span className="rounded-md bg-blue-500/15 px-2 py-0.5 font-medium text-blue-300">
                        Your score: {comment.userGivenScore}/5
                      </span>
                    )}
                  </div>

                  <div className="flex flex-wrap items-center gap-1.5">
                    <span className="mr-1 text-xs text-slate-400">
                      Rate comment (1–5 pts):
                    </span>
                    {[1, 2, 3, 4, 5].map((point) => {
                      const isSelected = comment.userGivenScore === point;
                      return (
                        <button
                          key={point}
                          type="button"
                          aria-pressed={isSelected}
                          aria-label={`Give ${point} points to ${comment.author}'s comment`}
                          onClick={() => handleScoreComment(comment.id, point)}
                          className={`h-8 min-w-8 rounded-lg px-2.5 text-xs font-semibold transition-colors cursor-pointer ${
                            isSelected
                              ? "bg-amber-500 text-slate-950 ring-2 ring-amber-300"
                              : "bg-slate-700 text-slate-200 hover:bg-blue-600 hover:text-white"
                          }`}
                        >
                          {point}
                        </button>
                      );
                    })}
                  </div>
                </div>
              </article>
            );
          })
        )}
      </div>
    </section>
  );
}
