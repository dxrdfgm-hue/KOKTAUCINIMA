import { DB } from '../types';

const API_URL = 'http://localhost:3001/api';

export const fetchDB = async (): Promise<DB> => {
  const response = await fetch(`${API_URL}/db`);
  if (!response.ok) {
    throw new Error('Failed to fetch DB');
  }
  return response.json();
};

export const saveDB = async (data: DB): Promise<{ success: boolean }> => {
  const response = await fetch(`${API_URL}/save`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify(data),
  });
  if (!response.ok) {
    throw new Error('Failed to save DB');
  }
  return response.json();
};