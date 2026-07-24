const API_KEY = 'live_hkFHQ9GxaUTU0TIvtCGEUPSaGmssTZdUyDJBeW4Zgl70D98GjESiC8loMEugQjZ1';
const BASE_URL = 'https://api.thecatapi.com/v1';

/**
 * Fetch all cat breeds from The Cat API
 */
export async function fetchBreeds() {
  try {
    const response = await fetch(`${BASE_URL}/breeds`, {
      headers: {
        'x-api-key': API_KEY,
      },
    });

    if (!response.ok) {
      throw new Error(`API Error: ${response.status} ${response.statusText}`);
    }

    const data = await response.json();
    return data;
  } catch (error) {
    console.error('Error fetching cat breeds:', error);
    throw error;
  }
}

/**
 * Get image URL for a breed with fallbacks
 */
export function getBreedImageUrl(breed) {
  if (breed?.image?.url) {
    return breed.image.url;
  }
  if (breed?.reference_image_id) {
    return `https://cdn2.thecatapi.com/images/${breed.reference_image_id}.jpg`;
  }
  // High quality cute cat fallback image
  return 'https://images.unsplash.com/photo-1514888286974-6c03e2ca1dba?auto=format&fit=crop&w=600&q=80';
}

/**
 * Calculate statistics from breeds array
 */
export function calculateBreedStats(breeds = []) {
  const totalBreeds = breeds.length;
  const uniqueCountries = new Set(
    breeds.map((b) => b.origin).filter(Boolean)
  ).size;

  return {
    totalBreeds,
    countries: uniqueCountries,
    status: 'Online (200 OK)',
  };
}
