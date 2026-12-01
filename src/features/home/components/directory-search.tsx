"use client";

import { useRef, useState } from "react";
import { Icon } from "@/components/ui/icon";

import type { DirectorySearchProps } from "@/features/home/types";

function normalize(value: string) {
  return value
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .trim();
}

export function DirectorySearch({ entries, labels, shortcuts }: DirectorySearchProps) {
  const [query, setQuery] = useState("");
  const input = useRef<HTMLInputElement>(null);
  const terms = normalize(query).split(/\s+/).filter(Boolean);
  const matches = terms.length
    ? entries.filter((entry) =>
        terms.every((term) =>
          normalize(`${entry.title} ${entry.detail} ${entry.keywords}`).includes(term),
        ),
      )
    : [];

  function clear() {
    setQuery("");
    input.current?.focus();
  }

  return (
    <div className="card-surface relative p-6">
      <div className="mb-5 inline-flex size-11 items-center justify-center rounded-xl bg-blue-50">
        <Icon name="search" className="size-5" />
      </div>
      <h2 className="text-xl font-bold tracking-tight sm:text-2xl">{labels.title}</h2>
      <p className="mt-2 text-sm leading-6 text-slate-500">{labels.description}</p>
      <search>
        <form
          className="mt-6"
          onSubmit={(event) => {
            event.preventDefault();
            document.querySelector<HTMLAnchorElement>("#directory-results a")?.focus();
          }}
        >
          <label htmlFor="directory-search" className="sr-only">
            {labels.title}
          </label>
          <div className="flex items-center gap-3 rounded-lg border border-slate-300 bg-slate-50 px-3 focus-within:border-brand-blue focus-within:ring-2 focus-within:ring-blue-100">
            <Icon name="search" className="size-4 text-slate-400" />
            <input
              ref={input}
              id="directory-search"
              name="q"
              type="search"
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              onKeyDown={(event) => {
                if (event.key === "Escape") clear();
              }}
              placeholder={labels.placeholder}
              autoComplete="off"
              aria-controls="directory-results"
              className="min-w-0 flex-1 bg-transparent py-4 text-sm text-slate-800 placeholder:text-slate-400 focus:outline-none [&::-webkit-search-cancel-button]:appearance-none"
            />
            {query && (
              <button
                type="button"
                onClick={clear}
                aria-label={labels.clear}
                className="flex size-10 items-center justify-center rounded-md hover:bg-slate-200"
              >
                <Icon name="close" className="size-4" />
              </button>
            )}
          </div>
        </form>
      </search>
      <output aria-live="polite" className="sr-only">
        {terms.length > 0 ? `${matches.length} ${labels.results}` : ""}
      </output>
      <div
        id="directory-results"
        className={
          terms.length ? "mt-4 max-h-72 overflow-y-auto rounded-lg border border-slate-200" : ""
        }
      >
        {terms.length > 0 &&
          (matches.length ? (
            <ul className="divide-y divide-slate-100">
              {matches.map((entry) => (
                <li key={entry.id}>
                  <a
                    href={entry.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group flex items-center gap-3 px-4 py-3 hover:bg-blue-50 focus-visible:bg-blue-50"
                  >
                    <span className="min-w-0 flex-1">
                      <span className="block text-sm font-semibold text-brand-blue">
                        {entry.title}
                      </span>
                      <span className="mt-1 block text-xs leading-5 text-slate-500">
                        {entry.detail}
                      </span>
                      <span className="sr-only"> — {labels.source}</span>
                    </span>
                    <Icon name="external" className="size-3.5 text-slate-400" />
                  </a>
                </li>
              ))}
            </ul>
          ) : (
            <div className="p-4 text-sm">
              <p className="font-semibold">{labels.noResults}</p>
              <p className="mt-1 leading-6 text-slate-500">{labels.noResultsHint}</p>
            </div>
          ))}
      </div>
      <div className="mt-5 flex flex-wrap items-center gap-x-3 gap-y-2 text-xs">
        <span className="text-slate-500">{labels.popular}</span>
        {shortcuts.map((shortcut) => (
          <a
            key={shortcut.href}
            href={shortcut.href}
            className="inline-flex min-h-9 items-center rounded-md bg-blue-50 px-2.5 font-medium text-brand-blue hover:bg-blue-100"
          >
            {shortcut.label}
          </a>
        ))}
      </div>
    </div>
  );
}
