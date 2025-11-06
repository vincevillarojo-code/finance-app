
import { useState, useEffect, useCallback } from 'react';
import type { CryptoPrice } from '../types';
import { fetchCryptoPrices } from '../services/coingecko';

export const useCryptoPrices = (cryptoIds: string[]) => {
  const [prices, setPrices] = useState<CryptoPrice>({});
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);

  const getPrices = useCallback(async () => {
    if (cryptoIds.length === 0) {
      setLoading(false);
      return;
    }
    setLoading(true);
    setError(null);
    try {
      const fetchedPrices = await fetchCryptoPrices(cryptoIds);
      setPrices(fetchedPrices);
    } catch (err) {
      setError('Failed to fetch prices.');
    } finally {
      setLoading(false);
    }
  }, [cryptoIds]);

  useEffect(() => {
    getPrices();
    const interval = setInterval(getPrices, 60000); // Refresh every 60 seconds
    return () => clearInterval(interval);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [getPrices]);

  return { prices, loading, error };
};
