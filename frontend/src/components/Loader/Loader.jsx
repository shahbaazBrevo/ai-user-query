import './Loader.css';

const Loader = () => {
  return (
    <div className="loader-container">
      <div className="loader-spinner" />
      <p className="loader-text">Analyzing your query with AI...</p>
    </div>
  );
};

export default Loader;
