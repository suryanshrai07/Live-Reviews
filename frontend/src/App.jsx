import { Route, Routes } from 'react-router';
import ReviewForm from './pages/ReviewForm.jsx';
import ReviewList from './pages/ReviewList.jsx';

export default function App() {
  return (
    <main>
      <h1>Live Reviews</h1>
      <Routes>
        <Route path="/" element={<ReviewList />} />
        <Route path="/new" element={<ReviewForm key="new" />} />
        <Route path="/:id" element={<ReviewForm key="edit" />} />
      </Routes>
    </main>
  );
}
