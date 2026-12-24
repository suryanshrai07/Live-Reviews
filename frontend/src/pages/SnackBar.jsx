import { useEffect, useState } from 'react';
import { api } from '../api';
export default function Snackbar({ id, onClose }) {
  const [message, setMessage] = useState('Review deleted successfully');

  useEffect(() => {
    const timer = setTimeout(() => onClose(null), 5000);
    return () => clearTimeout(timer);
  }, [onClose]);

  async function handleUndo() {
    try {
      await api.restore(id);
      onClose(null);
    } catch (err) {
      setMessage(err.message);
    }
  }

  return (
    <div className="snackbar" role="status">
      <span>{message}</span>
      <button onClick={handleUndo}>Undo</button>
    </div>
  );
}
