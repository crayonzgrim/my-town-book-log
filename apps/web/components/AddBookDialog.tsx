"use client";

import { useState } from "react";
import { useTranslations } from "next-intl";
import { Check, Search } from "lucide-react";
import { Dialog } from "./Dialog";
import { BookCoverPlaceholder } from "./BookCoverPlaceholder";

interface SearchBook {
  id: string;
  title: string;
  author: string;
}

const MOCK_SEARCH_RESULTS: SearchBook[] = [
  { id: "1", title: "아직도 가야 할 길", author: "M. 스캇 펙" },
  { id: "2", title: "인간관계론", author: "데일 카네기" },
  { id: "3", title: "자기관리론", author: "피터 드러커" },
];

interface AddBookDialogProps {
  open: boolean;
  onClose: () => void;
}

export function AddBookDialog({ open, onClose }: AddBookDialogProps) {
  const t = useTranslations();
  const [query, setQuery] = useState("");
  const [results, setResults] = useState<SearchBook[]>([]);
  const [selectedIds, setSelectedIds] = useState<Set<string>>(new Set());

  function handleSearch() {
    // TODO: API 연동
    setResults(MOCK_SEARCH_RESULTS);
  }

  function handleKeyDown(e: React.KeyboardEvent<HTMLInputElement>) {
    if (e.key === "Enter") {
      handleSearch();
    }
  }

  function toggleSelect(id: string) {
    setSelectedIds((prev) => {
      const next = new Set(prev);
      if (next.has(id)) {
        next.delete(id);
      } else {
        next.add(id);
      }
      return next;
    });
  }

  function handleAdd() {
    // TODO: API 연동
    onClose();
    setQuery("");
    setResults([]);
    setSelectedIds(new Set());
  }

  function handleClose() {
    onClose();
    setQuery("");
    setResults([]);
    setSelectedIds(new Set());
  }

  const selectedBooks = results.filter((book) => selectedIds.has(book.id));

  return (
    <Dialog
      open={open}
      onClose={handleClose}
      title={t("addBookDialog.title")}
      footer={
        <>
          <button
            type="button"
            onClick={handleClose}
            className="rounded-lg border border-border px-5 py-2 text-sm font-medium text-text-secondary transition-colors hover:bg-base"
          >
            {t("common.cancel")}
          </button>
          <button
            type="button"
            onClick={handleAdd}
            disabled={selectedIds.size === 0}
            className="rounded-lg bg-primary px-5 py-2 text-sm font-medium text-white transition-colors hover:bg-primary-hover disabled:cursor-not-allowed disabled:opacity-50"
          >
            {t("addBookDialog.addToLibrary")}
          </button>
        </>
      }
    >
      <div className="space-y-5">
        {/* Search Section */}
        <div className="space-y-2">
          <label className="text-sm font-semibold text-text-primary">
            {t("addBookDialog.searchLabel")}
          </label>
          <div className="flex gap-2">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-text-tertiary" />
              <input
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                onKeyDown={handleKeyDown}
                placeholder={t("addBookDialog.searchPlaceholder")}
                className="w-full rounded-lg border border-border bg-base-white py-2.5 pl-9 pr-3 text-sm text-text-primary outline-none transition-colors placeholder:text-text-tertiary focus:border-primary"
              />
            </div>
            <button
              type="button"
              onClick={handleSearch}
              className="shrink-0 rounded-lg bg-primary px-4 py-2.5 text-sm font-medium text-white transition-colors hover:bg-primary-hover"
            >
              {t("addBookDialog.searchButton")}
            </button>
          </div>
        </div>

        {/* Search Results */}
        {results.length > 0 && (
          <div className="space-y-2">
            <label className="text-sm font-semibold text-text-primary">
              {t("addBookDialog.searchResults")}
            </label>
            <div className="max-h-48 space-y-2 overflow-y-auto">
              {results.map((book) => {
                const isSelected = selectedIds.has(book.id);
                return (
                  <button
                    key={book.id}
                    type="button"
                    onClick={() => toggleSelect(book.id)}
                    className={`flex w-full items-center gap-3 rounded-lg border p-3 text-left transition-colors ${
                      isSelected
                        ? "border-primary bg-primary/5"
                        : "border-border hover:border-primary/50"
                    }`}
                  >
                    <BookCoverPlaceholder className="h-12 w-9 shrink-0" />
                    <div className="min-w-0 flex-1">
                      <p className="truncate text-sm font-medium text-text-primary">
                        {book.title}
                      </p>
                      <p className="truncate text-xs text-text-secondary">
                        {book.author}
                      </p>
                    </div>
                    {isSelected && (
                      <Check className="h-5 w-5 shrink-0 text-primary" />
                    )}
                  </button>
                );
              })}
            </div>
          </div>
        )}

        {/* Selected Books */}
        {selectedBooks.length > 0 && (
          <div className="space-y-2">
            <label className="text-sm font-semibold text-text-primary">
              {t("addBookDialog.selectedBooks")}
            </label>
            <div className="space-y-2">
              {selectedBooks.map((book) => (
                <div
                  key={book.id}
                  className="flex items-center gap-3 rounded-lg bg-primary/10 p-3"
                >
                  <BookCoverPlaceholder className="h-12 w-9 shrink-0" />
                  <div className="min-w-0 flex-1">
                    <p className="truncate text-sm font-medium text-text-primary">
                      {book.title}
                    </p>
                    <p className="truncate text-xs text-text-secondary">
                      {book.author}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </Dialog>
  );
}
