import { useState, useEffect } from 'react';
import weddingData from '../data/weddingData.json';

/**
 * Hook para carregar e gerenciar dados do casamento
 * Simula um fetch com delay para demonstrar estados de loading
 */
function useWeddingData(dataKey = null, delay = 800) {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    setLoading(true);
    setError(null);

    // Simula chamada de API com delay
    const timer = setTimeout(() => {
      try {
        if (dataKey && weddingData[dataKey]) {
          setData(weddingData[dataKey]);
        } else if (!dataKey) {
          setData(weddingData);
        } else {
          throw new Error(`Dados não encontrados para: ${dataKey}`);
        }
        setLoading(false);
      } catch (err) {
        setError(err.message);
        setLoading(false);
      }
    }, delay);

    return () => clearTimeout(timer);
  }, [dataKey, delay]);

  // Função para recarregar os dados
  const refetch = () => {
    setLoading(true);
    setError(null);
    
    setTimeout(() => {
      try {
        if (dataKey && weddingData[dataKey]) {
          setData(weddingData[dataKey]);
        } else if (!dataKey) {
          setData(weddingData);
        }
        setLoading(false);
      } catch (err) {
        setError(err.message);
        setLoading(false);
      }
    }, delay);
  };

  return { data, loading, error, refetch };
}

export default useWeddingData;
