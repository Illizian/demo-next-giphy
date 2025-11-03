"use client";

import { usePathname, useSearchParams, useRouter } from "next/navigation";
import { useEffect, useState } from "react";

export default function SearchInput() {
	const params = useSearchParams();
	const pathname = usePathname();
	const { replace } = useRouter();

	const [query, setQuery] = useState<string>(params.get('q') || '');

	useEffect(() => {
		// TODO: Add a simple debounce
		const newParams = new URLSearchParams();
		if (query !== '') {
			newParams.set('q', query);
		}

		// NOTE: Added this check to ensure we only change it 
		// when nessescary (possible infinite loop)
		if (newParams.toString() !== params.toString()) {
			replace(`${pathname}?${newParams.toString()}`)
		}
	}, [params, pathname, query, replace])

	return (
		<input type="text" value={query} onChange={(e) => setQuery(e.target.value)} />
	);
}
