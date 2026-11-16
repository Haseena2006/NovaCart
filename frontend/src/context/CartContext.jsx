import { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';
import api from '../services/api';
import { useAuth } from './AuthContext';

const CartContext = createContext();

export function CartProvider({ children }) {
  const { user } = useAuth();
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const refresh = useCallback(async () => {
    if (!user) {
      setItems([]);
      return;
    }
    setLoading(true);
    try {
      const response = await api.get('/cart');
      setItems(response.data);
      setError('');
    } catch (requestError) {
      setError(requestError.response?.data?.message || 'Unable to load your cart.');
    } finally {
      setLoading(false);
    }
  }, [user]);

  useEffect(() => { refresh(); }, [refresh]);

  const addItem = async (productId, quantity = 1) => {
    await api.post('/cart', null, { params: { productId, quantity } });
    await refresh();
  };
  const updateItem = async (itemId, quantity) => {
    await api.put(`/cart/items/${itemId}`, null, { params: { quantity } });
    await refresh();
  };
  const removeItem = async (itemId) => {
    await api.delete(`/cart/items/${itemId}`);
    await refresh();
  };
  const clearCart = async () => {
    await api.delete('/cart');
    await refresh();
  };
  const cartCount = items.reduce((count, item) => count + item.quantity, 0);
  const value = useMemo(
    () => ({ items, cartCount, loading, error, refresh, addItem, updateItem, removeItem, clearCart }),
    [items, cartCount, loading, error, refresh],
  );
  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export const useCart = () => useContext(CartContext);
