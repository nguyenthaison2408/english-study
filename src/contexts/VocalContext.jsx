import React, { createContext, useCallback, useEffect, useState } from 'react';
import api from '../utils/axios.config';
import { useAuth } from '../hooks/useAuth';

export const VocalContext = createContext();
export const VocProvider = ({children}) => {
  const {user} = useAuth();
  const [voc, setVoc] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  useEffect(() => {setVoc([]); setError(null);}, [user?.userId]);
  const getAllVoc = useCallback(async () => {
    setLoading(true); setError(null);
    try {
      const {data} = await api.get('/vocals');
      setVoc(data);
      return {success: true, data};
    } catch (error) {
      const message = error.response?.data?.message || 'Không thể tải từ vựng';
      setError(message); return {success: false, error: message};
    } finally {setLoading(false);}
  }, []);
  const getVocById = useCallback(async id => {
    try {const {data} = await api.get(`/vocals/${id}`); return {success: true, data};}
    catch (error) {return {success: false, error: error.response?.data?.message || 'Không thể tải từ vựng'};}
  }, []);
  const learnWord = async (id, answer) => {
    const {data} = await api.post(`/vocals/${id}/learn`, {answer});
    setVoc(previous => previous.map(word => word._id === id ? {...word, isLearned: true} : word));
    return data;
  };
  const resetWord = async id => {
    const {data} = await api.delete(`/vocals/${id}/learn`);
    setVoc(previous => previous.map(word => word._id === id ? {...word, isLearned: false} : word));
    return data;
  };
  return <VocalContext.Provider value={{voc, loading, error, getAllVoc, getVocById, learnWord, resetWord}}>{children}</VocalContext.Provider>;
};
