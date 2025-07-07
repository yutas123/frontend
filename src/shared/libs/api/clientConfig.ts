const baseUrl = process.env.NEXT_PUBLIC_API_BASE_URL;

export const clientConfig = {
  baseUrl,
  headers: {
    'Content-Type': 'application/json',
  },
};
