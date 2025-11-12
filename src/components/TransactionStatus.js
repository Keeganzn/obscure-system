import React from 'react';

export default function TransactionStatus({ tx }) {
  return (
    <div>
      <h4>Transaction {tx?.id}</h4>
      <div>Status: {tx?.status}</div>
      <div>Amount: {tx?.amount}</div>
    </div>
  );
}