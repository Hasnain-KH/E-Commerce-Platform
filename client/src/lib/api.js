const API_BASE_URL = '/api';

export const getProducts = async ({ featured } = {}) => {
  const params = new URLSearchParams();
  if (featured) {
    params.set('featured', 'true');
  }

  const query = params.toString();
  const response = await fetch(
    `${API_BASE_URL}/products${query ? `?${query}` : ''}`
  );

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
