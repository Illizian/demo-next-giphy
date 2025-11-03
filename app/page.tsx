import SearchInput from "@/components/search-input";
import SearchResults from "@/components/search-results";
import { Suspense } from "react";

export default async function Home({ searchParams }: { searchParams?: Promise<{ q?: string }> }) {
  // NOTE: Added the `|| ''` to ensure a string for <SearchResults />
  const query = (await searchParams)?.q || '';

  return (
    <div>
      <SearchInput />

      {/* NOTE: Added the new SearchResults component, and we wrap it in a Suspense boundary */}
      <Suspense fallback={<p>Loading results...</p>}>
        <SearchResults query={query} />
      </Suspense>
    </div>
  );
}
