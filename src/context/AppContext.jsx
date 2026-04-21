import React, { createContext, useReducer, useEffect } from 'react';
import AppReducer from '../reducer/AppReducer';
import { getToken, getDataset } from '../services/api';

export const AppContext = createContext();

// Set your Student ID here
const STUDENT_ID = 'E0423036'; 
const PASSWORD = '241341';

export const AppProvider = ({ children }) => {
  const [state, dispatch] = useReducer(AppReducer, {
    orders: [],
    filteredRestaurant: '',
    loading: true,
    error: null,
  });

  // Fetch data on app load
  useEffect(() => {
    const fetchData = async () => {
      try {
        // Step 1: Get token
        await getToken(STUDENT_ID, PASSWORD);

        // Step 2: Get dataset
        const data = await getDataset();
        dispatch({ type: 'SET_ORDERS', payload: data.orders || [] });
      } catch (error) {
        dispatch({
          type: 'SET_ERROR',
          payload: error.message || 'Failed to fetch data',
        });
      }
    };

    fetchData();
  }, []);

  return (
    <AppContext.Provider value={{ state, dispatch }}>
      {children}
    </AppContext.Provider>
  );
};
