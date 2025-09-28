import React, { useEffect, useState } from 'react';
import familyService from './services/familyService';
import FamilyCard from './components/FamilyCard';
import './App.css';

function App() {
  const [members, setMembers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    fetchFamilyMembers();
  }, []);

  const fetchFamilyMembers = async () => {
    try {
      setLoading(true);
      const data = await familyService.getAllMembers();
      setMembers(data);
      setError(null);
    } catch (err) {
      console.error('Error fetching family members:', err);
      setError('Failed to load family members. Please try again later.');
    } finally {
      setLoading(false);
    }
  };

  const groupMembersByGeneration = () => {
    const grouped = {};
    members.forEach(member => {
      if (!grouped[member.generation]) {
        grouped[member.generation] = [];
      }
      grouped[member.generation].push(member);
    });
    return grouped;
  };

  if (loading) {
    return (
      <div className="app-container">
        <div className="loading-container">
          <div className="loading-spinner"></div>
          <p>Loading family tree...</p>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="app-container">
        <div className="error-container">
          <h2>❌ Error</h2>
          <p>{error}</p>
          <button onClick={fetchFamilyMembers} className="retry-button">
            Try Again
          </button>
        </div>
      </div>
    );
  }

  const groupedMembers = groupMembersByGeneration();
  const generations = Object.keys(groupedMembers).sort((a, b) => parseInt(a) - parseInt(b));

  return (
    <div className="app-container">
      <header className="app-header">
        <h1>🌳 Family Tree</h1>
        <p>Discover your family connections</p>
      </header>

      <main className="app-main">
        {generations.map(generation => (
          <section key={generation} className="generation-section">
            <h2 className="generation-title">
              Generation {generation}
              <span className="member-count">({groupedMembers[generation].length} members)</span>
            </h2>
            <div className="members-grid">
              {groupedMembers[generation].map(member => (
                <FamilyCard key={member.memberID} member={member} />
              ))}
            </div>
          </section>
        ))}
      </main>

      <footer className="app-footer">
        <p>Family Tree App - Built with React & ASP.NET Core</p>
      </footer>
    </div>
  );
}

export default App;