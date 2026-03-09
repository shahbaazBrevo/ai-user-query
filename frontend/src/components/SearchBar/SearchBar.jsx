import { useState } from 'react';
import './SearchBar.css';

const EXAMPLE_PROMPTS = [
  'Show me users who are obese or going to be',
  'Vegetarians in Bangalore under 30',
  'Smokers with BMI above 30',
  'Users who sleep less than 5 hours',
  'Married women with a masters degree',
];

const SearchBar = ({ onSearch, onFetchAll, onClear, loading }) => {
  const [prompt, setPrompt] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    if (prompt.trim() && !loading) {
      onSearch(prompt.trim());
    }
  };

  const handleExampleClick = (example) => {
    setPrompt(example);
    onSearch(example);
  };

  const handleClear = () => {
    setPrompt('');
    onClear();
  };

  return (
    <div className="search-bar">
      <form className="search-form" onSubmit={handleSubmit}>
        <div className="input-wrapper">
          <svg className="search-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <circle cx="11" cy="11" r="8" />
            <path d="m21 21-4.35-4.35" />
          </svg>
          <input
            type="text"
            value={prompt}
            onChange={(e) => setPrompt(e.target.value)}
            placeholder="Ask anything about users... e.g. 'obese users who don't exercise'"
            disabled={loading}
          />
          {prompt && (
            <button type="button" className="clear-input" onClick={handleClear} aria-label="Clear">
              &times;
            </button>
          )}
        </div>
        <div className="search-actions">
          <button type="submit" className="btn btn-primary" disabled={loading || !prompt.trim()}>
            {loading ? 'Searching...' : 'Search'}
          </button>
          <button type="button" className="btn btn-secondary" onClick={onFetchAll} disabled={loading}>
            Show All
          </button>
        </div>
      </form>
      <div className="example-prompts">
        <span className="example-label">Try:</span>
        {EXAMPLE_PROMPTS.map((example) => (
          <button
            key={example}
            className="example-chip"
            onClick={() => handleExampleClick(example)}
            disabled={loading}
          >
            {example}
          </button>
        ))}
      </div>
    </div>
  );
};

export default SearchBar;
