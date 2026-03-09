import './EmptyState.css';

const EmptyState = ({ hasSearched }) => {
  if (hasSearched) {
    return (
      <div className="empty-state">
        <div className="empty-icon">🔍</div>
        <h3>No users found</h3>
        <p>Try a different query or broaden your search criteria.</p>
      </div>
    );
  }

  return (
    <div className="empty-state">
      <div className="empty-icon">💡</div>
      <h3>Ask anything about your users</h3>
      <p>
        Type a natural language query above to search across 30+ user attributes
        including health, location, lifestyle, and more.
      </p>
    </div>
  );
};

export default EmptyState;
