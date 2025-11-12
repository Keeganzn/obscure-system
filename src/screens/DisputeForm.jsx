import React, { useState } from 'react';

export default function DisputeForm() {
  const [reason, setReason] = useState('');
  const onSubmit = (e) => {
    e.preventDefault();
    // save to /disputes
    alert('Dispute submitted (dev stub)');
  };

  return (
    <div>
      <h2>Open Dispute</h2>
      <form onSubmit={onSubmit}>
        <textarea placeholder="Reason" value={reason} onChange={e => setReason(e.target.value)} />
        <button type="submit">Submit Dispute</button>
      </form>
    </div>
  );
}