import UserCard from '../UserCard/UserCard';
import './UserList.css';

const UserList = ({ users, resultCount, lastPrompt }) => {
  return (
    <div className="user-list">
      <div className="result-header">
        <p className="result-summary">
          Found <strong>{resultCount}</strong> user{resultCount !== 1 ? 's' : ''}
          {lastPrompt && lastPrompt !== 'All users' && (
            <span className="result-query"> for &ldquo;{lastPrompt}&rdquo;</span>
          )}
        </p>
      </div>
      <div className="user-grid">
        {users.map((user) => (
          <UserCard key={user._id || user.email} user={user} />
        ))}
      </div>
    </div>
  );
};

export default UserList;
