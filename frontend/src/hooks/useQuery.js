import { useState, useCallback } from 'react';
import { queryUsers, getAllUsers } from '../services/api';

const useQuery = () => {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [lastPrompt, setLastPrompt] = useState('');
  const [resultCount, setResultCount] = useState(null);

  const search = useCallback(async (prompt) => {
    if (!prompt.trim()) return;

    setLoading(true);
    setError(null);
    setLastPrompt(prompt);

    try {
      const data = await queryUsers(prompt);
      setUsers(data.users || []);
      setResultCount(data.count ?? (data.users || []).length);
    } catch (err) {
      const message =
        err.response?.data?.error ||
        err.response?.data?.message ||
        'Something went wrong. Is the backend running?';
      setError(message);
      setUsers([]);
      setResultCount(null);
    } finally {
      setLoading(false);
    }
  }, []);

  const fetchAll = useCallback(async () => {
    setLoading(true);
    setError(null);
    setLastPrompt('All users');

    try {
      const data = await getAllUsers();
      setUsers(data.users || []);
      setResultCount(data.count ?? (data.users || []).length);
    } catch (err) {
      const message =
        err.response?.data?.error ||
        err.response?.data?.message ||
        'Something went wrong. Is the backend running?';
      setError(message);
      setUsers([]);
      setResultCount(null);
    } finally {
      setLoading(false);
    }
  }, []);

  const clear = useCallback(() => {
    setUsers([]);
    setError(null);
    setLastPrompt('');
    setResultCount(null);
  }, []);

  return { users, loading, error, lastPrompt, resultCount, search, fetchAll, clear };
};

export default useQuery;
