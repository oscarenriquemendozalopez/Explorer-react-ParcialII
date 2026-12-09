import { useEffect, useMemo, useState } from "react";
import { filterCountries } from "../utils/filter";
import type { Country } from "../types/country";

const INITIAL_VISIBLE_COUNTRIES: number = 8;

interface UseSearchResult {
  query: string;
  debouncedQuery: string;
  region: string;
  visibleCountries: Country[];
  setQuery: (value: string) => void;
  setRegion: (value: string) => void;
}

export function useSearch(
  countries: Country[],
): UseSearchResult {
  const [query, setQuery] = useState<string>("");
  const [debouncedQuery, setDebouncedQuery] = useState<string>("");
  const [region, setRegion] = useState<string>("");

  useEffect(() => {
    const timer: ReturnType<typeof setTimeout> = setTimeout(
      () => setDebouncedQuery(query),
      300,
    );

    return () => clearTimeout(timer);
  }, [query]);

  const visibleCountries: Country[] = useMemo((): Country[] => {
    const filtered: Country[] = filterCountries(
      countries,
      debouncedQuery,
      region,
    );

    const hasFilters: boolean =
      debouncedQuery.trim() !== "" || region !== "";

    return hasFilters
      ? filtered
      : filtered.slice(0, INITIAL_VISIBLE_COUNTRIES);
  }, [countries, debouncedQuery, region]);

  return {
    query,
    debouncedQuery,
    region,
    visibleCountries,
    setQuery,
    setRegion,
  };
}