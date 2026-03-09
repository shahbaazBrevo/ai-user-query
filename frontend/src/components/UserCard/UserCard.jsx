import './UserCard.css';

const getBmiClass = (category) => {
  if (!category) return '';
  const map = {
    underweight: 'bmi-underweight',
    normal: 'bmi-normal',
    overweight: 'bmi-overweight',
    obese: 'bmi-obese',
  };
  return map[category.toLowerCase()] || '';
};

const getFoodIcon = (pref) => {
  if (!pref) return '';
  const map = {
    vegetarian: '🟢',
    vegan: '🌱',
    'non-vegetarian': '🔴',
    eggetarian: '🟡',
    pescatarian: '🐟',
  };
  return map[pref.toLowerCase()] || '';
};

const UserCard = ({ user }) => {
  const age = user.age || '—';
  const bmi = user.bmi ? user.bmi.toFixed(1) : '—';
  const city = user.address?.city || '—';
  const state = user.address?.state || '';
  const location = state ? `${city}, ${state}` : city;

  return (
    <div className="user-card">
      <div className="user-card-header">
        <div className="user-avatar">
          {user.firstName?.[0]}{user.lastName?.[0]}
        </div>
        <div className="user-identity">
          <h3 className="user-name">{user.firstName} {user.lastName}</h3>
          <p className="user-occupation">{user.occupation || 'N/A'}</p>
        </div>
      </div>

      <div className="user-card-body">
        <div className="user-stats">
          <div className="stat">
            <span className="stat-label">Age</span>
            <span className="stat-value">{age}</span>
          </div>
          <div className="stat">
            <span className="stat-label">BMI</span>
            <span className={`stat-value bmi-badge ${getBmiClass(user.bmiCategory)}`}>
              {bmi}
            </span>
          </div>
          <div className="stat">
            <span className="stat-label">Height</span>
            <span className="stat-value">{user.heightCm ? `${user.heightCm} cm` : '—'}</span>
          </div>
          <div className="stat">
            <span className="stat-label">Weight</span>
            <span className="stat-value">{user.weightKg ? `${user.weightKg} kg` : '—'}</span>
          </div>
        </div>

        <div className="user-details">
          <div className="detail-row">
            <span className="detail-icon">📍</span>
            <span>{location}</span>
          </div>
          <div className="detail-row">
            <span className="detail-icon">{getFoodIcon(user.foodPreference)}</span>
            <span>{user.foodPreference || 'N/A'}</span>
          </div>
          {user.gender && (
            <div className="detail-row">
              <span className="detail-icon">👤</span>
              <span>{user.gender}</span>
            </div>
          )}
          {user.religion && (
            <div className="detail-row">
              <span className="detail-icon">🙏</span>
              <span>{user.religion}</span>
            </div>
          )}
        </div>

        {user.hobbies && user.hobbies.length > 0 && (
          <div className="user-hobbies">
            {user.hobbies.slice(0, 3).map((hobby) => (
              <span key={hobby} className="hobby-tag">{hobby}</span>
            ))}
            {user.hobbies.length > 3 && (
              <span className="hobby-tag hobby-more">+{user.hobbies.length - 3}</span>
            )}
          </div>
        )}
      </div>

      <div className="user-card-footer">
        {user.maritalStatus && <span className="footer-tag">{user.maritalStatus}</span>}
        {user.educationLevel && <span className="footer-tag">{user.educationLevel}</span>}
        {user.exerciseFrequency && (
          <span className="footer-tag">Exercise: {user.exerciseFrequency}</span>
        )}
      </div>
    </div>
  );
};

export default UserCard;
