import { Route, Routes } from 'react-router';
import ReviewForm from './pages/ReviewForm.jsx';
import ReviewList from './pages/ReviewList.jsx';
import { useReviews } from './useReviews.js';

export default function App() {
  const { rows, error } = useReviews();

  return (
    <main>
      <h1>Live Reviews</h1>
      <Routes>
        <Route path="/" element={<ReviewList rows={rows} loadError={error} />} />
        <Route path="/new" element={<ReviewForm key="new" />} />
        <Route path="/:id" element={<ReviewForm key="edit" />} />
      </Routes>
    </main>
  );
}