import React from 'react';
import './FamilyCard.css';

const FamilyCard = ({ member }) => {
  const getGenderIcon = (gender) => {
    return gender === 'M' ? '👨' : '👩';
  };

  const getRelationColor = (relation) => {
    switch (relation) {
      case 0: return '#4CAF50'; // Root - Green
      case 1: return '#2196F3'; // Child - Blue
      case 2: return '#FF9800'; // Spouse - Orange
      default: return '#9E9E9E'; // Default - Grey
    }
  };

  const getRelationText = (relation) => {
    switch (relation) {
      case 0: return 'Root';
      case 1: return 'Child';
      case 2: return 'Spouse';
      default: return 'Unknown';
    }
  };

  return (
    <div className="member-card" style={{ borderColor: getRelationColor(member.relation) }}>
      <div className="member-header">
        <div className="member-avatar">
          <span className="gender-icon">{getGenderIcon(member.gender)}</span>
        </div>
        <div className="member-badge" style={{ backgroundColor: getRelationColor(member.relation) }}>
          {getRelationText(member.relation)}
        </div>
      </div>
      <div className="member-details">
        <h3 className="member-name">{member.firstName}</h3>
        <p className="member-relation">{member.relationshipToRoot}</p>
        <div className="member-info">
          <span className="info-item">
            <strong>Generation:</strong> {member.generation}
          </span>
          {member.relationID && (
            <span className="info-item">
              <strong>Related to ID:</strong> {member.relationID}
            </span>
          )}
        </div>
      </div>
    </div>
  );
};

export default FamilyCard; 