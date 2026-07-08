import axios from "axios";

const UNSPLASH_KEY = import.meta.env.VITE_UNSPLASH_KEY;
const PEXELS_KEY = import.meta.env.VITE_PEXELS_KEY;
const GIPHY_KEY = import.meta.env.VITE_GIPHY_KEY;

export async function fetchPhotos(query) {
  const res = await axios.get(
    "https://api.unsplash.com/search/photos",
    {
      params: { query },
      headers: {
        Authorization: `Client-ID ${UNSPLASH_KEY}`,
      },
    }
  );

  return res.data;
}

export async function fetchVideos(query) {
  const res = await axios.get(
    "https://api.pexels.com/videos/search",
    {
      params: { query },
      headers: {
        Authorization: PEXELS_KEY,
      },
    }
  );

  return res.data;
}

export async function fetchGIF(query) {
  const res = await axios.get(
    "https://api.giphy.com/v1/gifs/search",
    {
      params: {
        api_key: GIPHY_KEY,
        q: query,
        limit: 20,
      },
    }
  );

  return res.data;
}