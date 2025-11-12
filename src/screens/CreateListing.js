import React, { useState } from 'react';

export default function CreateListing() {
  const [title, setTitle] = useState('');
  const [price, setPrice] = useState('');

  const onSubmit = (e) => {
    e.preventDefault();
    // save to /listings in Firestore
    alert(`Create listing stub: ${title} @ ${price}`);
  };

  return (
    <div>
      <h2>Create Listing</h2>
      <form onSubmit={onSubmit}>
        <div><input placeholder="Title" value={title} onChange={e => setTitle(e.target.value)} /></div>
        <div><input placeholder="Price" value={price} onChange={e => setPrice(e.target.value)} /></div>
        <button type="submit">Create</button>
      </form>
    </div>
  );
}