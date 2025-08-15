import React from 'react';

const RaceDescription = ({ race }) => {
  const defaultRace = {
    name: 'Rag Race 5K',
    date: 'Saturday August 2, 2025',
    distance: '5 kilometers',
    location: 'Surf City, NJ',
    registrationFee: 0,
    participantCount: 8,
    status: 'Registration Closed',
    description: 'Join us for our annual Rag Race 5K! This exciting race brings together runners of all skill levels for a fun and competitive event. Perfect weather conditions and a scenic route make this a must-attend race for the community.'
  };

  const raceData = race || defaultRace;

  return (
    <div style={{ 
      border: '1px solid #ddd', 
      borderRadius: '8px', 
      padding: '20px', 
      margin: '20px 0',
      backgroundColor: '#f9f9f9'
    }}>
      <div style={{ 
        display: 'flex', 
        justifyContent: 'space-between', 
        alignItems: 'center',
        marginBottom: '15px'
      }}>
        <h2 style={{ margin: 0, color: '#333' }}>{raceData.name}</h2>
        <span style={{ 
          padding: '5px 10px', 
          backgroundColor: '#28a745', 
          color: 'white', 
          borderRadius: '15px',
          fontSize: '12px'
        }}>
          {raceData.status}
        </span>
      </div>
      
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '10px', marginBottom: '15px' }}>
        <div>
          <strong>Date:</strong> {raceData.date}
        </div>
        <div>
          <strong>Distance:</strong> {raceData.distance}
        </div>
        <div>
          <strong>Location:</strong> {raceData.location}
        </div>
        <div>
          <strong>Registration Fee:</strong> ${raceData.registrationFee}
        </div>
        <div>
          <strong>Participants:</strong> {raceData.participantCount} registered
        </div>
      </div>
      
      <div>
        <h3 style={{ marginBottom: '10px', color: '#555' }}>About This Race</h3>
        <p style={{ lineHeight: '1.5', color: '#666' }}>{raceData.description}</p>
      </div>
    </div>
  );
};

export default RaceDescription;