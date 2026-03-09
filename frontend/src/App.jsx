import SearchBar from './components/SearchBar/SearchBar';
import UserList from './components/UserList/UserList';
import Loader from './components/Loader/Loader';
import EmptyState from './components/EmptyState/EmptyState';
import useQuery from './hooks/useQuery';
import './App.css';

function App() {
  const { users, loading, error, lastPrompt, resultCount, search, fetchAll, clear } = useQuery();

  const hasSearched = !!lastPrompt;
  const hasResults = users.length > 0;

  return (
    <div className="app">
      <header className="app-header">
        <div className="header-content">
          <h1 className="app-title">
            <span className="title-icon">⚡</span>
            AI User Query
          </h1>
          <p className="app-subtitle">
            Search your user database with natural language, powered by AI
          </p>
        </div>
      </header>

      <main className="app-main">
        <section className="search-section">
          <SearchBar
            onSearch={search}
            onFetchAll={fetchAll}
            onClear={clear}
            loading={loading}
          />
        </section>

        <section className="results-section">
          {error && (
            <div className="error-banner">
              <span className="error-icon">⚠️</span>
              <p>{error}</p>
            </div>
          )}

          {loading && <Loader />}

          {!loading && hasResults && (
            <UserList
              users={users}
              resultCount={resultCount}
              lastPrompt={lastPrompt}
            />
          )}

          {!loading && !hasResults && !error && (
            <EmptyState hasSearched={hasSearched} />
          )}
        </section>
      </main>

      <footer className="app-footer">
        <p>Built with React + Node.js + Google Gemini + MongoDB</p>
      </footer>
    </div>
  );
}

export default App;
