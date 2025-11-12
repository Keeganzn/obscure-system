import React, { createContext, useContext, useState } from 'react';
import { db } from '../services/firebaseConfig';

const TransactionContext = createContext();

export function TransactionProvider({ children }) {
  const [transactions, setTransactions] = useState([]);

  // placeholder: implement real queries to /transactions
  const fetchTransactions = async (userId) => {
    // Example: const snap = await db.collection('transactions').where('buyerId', '==', userId).get();
    // setTransactions(snap.docs.map(d => ({ id: d.id, ...d.data() })));
  };

  const value = { transactions, fetchTransactions };

  return <TransactionContext.Provider value={value}>{children}</TransactionContext.Provider>;
}

export const useTransactions = () => useContext(TransactionContext);