import React, { useEffect, useState } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import './Search.css';

function Search({ onChange }) {
  const [input, setInput] = useState('');
  const [debouncedInput, setDebouncedInput] = useState('');
  const navigate = useNavigate();
  const location = useLocation();

  // Handle typing
  const handleInputChange = (e) => {
    setInput(e.target.value);
  };

  // Debounce typing (wait 500ms)
  useEffect(() => {
    const timeout = setTimeout(() => {
      setDebouncedInput(input);
    }, 500);
    return () => clearTimeout(timeout);
  }, [input]);

  // Trigger search and conditional navigation
  useEffect(() => {
    const trimmed = debouncedInput.trim();

    // Always trigger onChange (even for empty string, to reset results)
    onChange(trimmed);

    // Navigate to page 1 only if:
    // 1. user typed something (not empty)
    // 2. current path starts with /page/
    // 3. not already on /page/1
    if (
      trimmed !== '' &&
      location.pathname.startsWith('/page/') &&
      location.pathname !== '/page/1'
    ) {
      navigate('/page/1', { replace: true });
    }

    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [debouncedInput]); // only depend on debouncedInput

  return (
    <div className="search">
      <input
        className="search_text"
        type="text"
        placeholder="🔍 Search Blog"
        onChange={handleInputChange}
        value={input}
      />
      {input && (
        <button className="clear_btn" onClick={() => setInput('')}>
          ❌
        </button>
      )}
    </div>
  );
}

export default Search;
