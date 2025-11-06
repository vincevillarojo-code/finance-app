
import type { CryptoPrice } from '../types';

export const fetchCryptoPrices = async (cryptoIds: string[]): Promise<CryptoPrice> => {
  if (cryptoIds.length === 0) {
    return {};
  }
  const ids = cryptoIds.join(',');
  const url = `https://api.coingecko.com/api/v3/simple/price?ids=${ids}&vs_currencies=php`;
  try {
    const response = await fetch(url);
    if (!response.ok) {
      throw new Error('Network response was not ok');
    }
    const data: CryptoPrice = await response.json();
    return data;
  } catch (error) {
    console.error('Failed to fetch crypto prices:', error);
    return {};
  }
};
