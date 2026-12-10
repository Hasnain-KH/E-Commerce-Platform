const API_BASE_URL =
  import.meta.env.VITE_API_URL || 'http://localhost:5000/api';

export const getProducts = async ({ featured } = {}) => {
  const url = new URL(`${API_BASE_URL}/products`);
  if (featured) {
    url.searchParams.set('featured', 'true');
  }

  const response = await fetch(url.toString());

  if (!response.ok) {
    throw new Error('Unable to load products right now.');
  }

  return response.json();
};

export const getProductById = async (id) => {
  const response = await fetch(`${API_BASE_URL}/products/${id}`);

  if (response.status === 404) {
    return null;
  }

  if (!response.ok) {
    throw new Error('Unable to load this product right now.');
  }

  return response.json();
};

export const formatPrice = (price) => {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
    maximumFractionDigits: 0,
  }).format(price);
};
