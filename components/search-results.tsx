// TODO: Refactor into an env
const BASE_URL = 'https://api.giphy.com/v1/gifs/search?api_key=<REDACTED>';

type GiphyGif = {
	type: string;
	images: {
		[key: string]: {
			height: number;
			width: number;
			url: string;
			webp: string;
		}
	}
}

type GiphyResponse = {
	data: GiphyGif[];
}

async function getSearchResults(query: string): Promise<string[]> {
	if (!query) {
		return [];
	}

	const response = await fetch(`${BASE_URL}&q=${query}`);
	// TODO: I would probably refactor this to use zod
	const data = await response.json() as GiphyResponse;

	return data.data.map((result) => result.images.fixed_height_downsampled?.url);
}

export default async function SearchResults({ query }: { query: string }) {
	const results = await getSearchResults(query);

	{/* TODO: Make it pretty, probably a simple `grid grid-cols-3` */ }
	return results.length === 0
		? <p>No Results Found</p>
		: <ul>
			{/* TODO: Update this to use Next/Image with applicable configuration */}
			{results.map((value, key) => <li key={`result_${key}`}><img src={value} /></li>)}
		</ul>;
}
