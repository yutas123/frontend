import { useState } from 'react';
import { importAnalysisResult } from '../services';

export const useImportAnalysis = () => {
  const [documents, setDocuments] = useState<string[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const executeImport = async (propertyId: string) => {
    setIsLoading(true);
    setError(null);
    try {
      const result = await importAnalysisResult(propertyId);
      setDocuments(result);
    } catch (err) {
      const message = err instanceof Error ? err.message : '取り込みに失敗しました';
      setError(message);
    } finally {
      setIsLoading(false);
    }
  };

  return {
    documents,
    isLoading,
    error,
    executeImport,
  };
};
