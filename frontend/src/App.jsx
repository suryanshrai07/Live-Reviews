import { Route, Routes } from 'react-router';
import ReviewForm from './pages/ReviewForm.jsx';
import ReviewList from './pages/ReviewList.jsx';
import { useReviews } from './useReviews.js';
import { useState } from 'react';
import Snackbar from './pages/snackbar.jsx';

export default function App() {
  const { rows, error } = useReviews();
  const [deletedId, setDeletedId] = useState(null);
  return (
    <main>
      <h1>Live Reviews</h1>
      <Routes>
        <Route
          path="/"
          element={
            <ReviewList
              rows={rows}
              loadError={error}
              onDeleted={setDeletedId}
            />
          }
        />
        <Route path="/new" element={<ReviewForm key="new" />} />
        <Route
          path="/:id"
          element={<ReviewForm key="edit" onDeleted={setDeletedId} />}
        />
      </Routes>
      {deletedId && (
        <Snackbar key={deletedId} id={deletedId} onClose={setDeletedId} />
      )}
    </main>
  );
}
