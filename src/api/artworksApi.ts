import type { ApiResponse } from "../types/artwork";


export async function getArtworks(page: number): Promise<ApiResponse> {
  const url = `https://api.artic.edu/api/v1/artworks?page=${page}`;

  const response = await fetch(url);

  if (!response.ok) {
    throw new Error("Artworks API request failed");
  }

  return response.json();
}
