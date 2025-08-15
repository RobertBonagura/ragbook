import React, { useState } from 'react';

const RaceDescription = ({ race }) => {
  const [isCollapsed, setIsCollapsed] = useState(false);
  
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
      borderRadius: 'clamp(8px, 2vw, 12px)', 
      padding: 'clamp(12px, 4vw, 20px)', 
      margin: 'clamp(12px, 3vw, 20px) clamp(8px, 2vw, 16px)',
      backgroundColor: '#f9f9f9',
      maxWidth: '100%',
      boxSizing: 'border-box'
    }}>
      {/* Header with Collapse Toggle */}
      <div style={{ 
        display: 'flex', 
        justifyContent: 'space-between',
        alignItems: 'flex-start',
        flexWrap: 'wrap',
        gap: 'clamp(8px, 2vw, 12px)',
        marginBottom: isCollapsed ? 0 : 'clamp(12px, 3vw, 20px)'
      }}>
        <div style={{ flex: 1, minWidth: '200px' }}>
          <h2 style={{ 
            margin: '0 0 clamp(8px, 2vw, 12px) 0', 
            color: '#333',
            fontSize: 'clamp(1.25rem, 5vw, 1.75rem)',
            lineHeight: '1.2',
            wordBreak: 'break-word'
          }}>{raceData.name}</h2>
          
          <span style={{ 
            padding: 'clamp(6px, 2vw, 8px) clamp(12px, 3vw, 16px)', 
            backgroundColor: raceData.status === 'Registration Closed' ? '#dc3545' : '#28a745', 
            color: 'white', 
            borderRadius: 'clamp(12px, 3vw, 20px)',
            fontSize: 'clamp(12px, 3vw, 14px)',
            fontWeight: '600',
            whiteSpace: 'nowrap',
            display: 'inline-block'
          }}>
            {raceData.status}
          </span>
        </div>
        
        <button
          onClick={() => setIsCollapsed(!isCollapsed)}
          style={{
            backgroundColor: 'white',
            border: '1px solid #dee2e6',
            borderRadius: 'clamp(8px, 2vw, 12px)',
            padding: 'clamp(8px, 2vw, 12px)',
            cursor: 'pointer',
            fontSize: 'clamp(16px, 4vw, 20px)',
            color: '#666',
            minHeight: '44px',
            minWidth: '44px',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            transition: 'all 0.2s ease',
            boxShadow: '0 2px 4px rgba(0,0,0,0.1)',
            flexShrink: 0
          }}
          onMouseEnter={(e) => {
            e.target.style.backgroundColor = '#f8f9fa';
            e.target.style.transform = 'scale(1.05)';
          }}
          onMouseLeave={(e) => {
            e.target.style.backgroundColor = 'white';
            e.target.style.transform = 'scale(1)';
          }}
          title={isCollapsed ? 'Expand race details' : 'Collapse race details'}
        >
          {isCollapsed ? '📖' : '📕'}
        </button>
      </div>
      
      {/* Collapsible Content */}
      {!isCollapsed && (
        <>
          {/* Details - Single column on mobile, responsive grid */}
          <div style={{ 
            display: 'grid', 
            gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 200px), 1fr))', 
            gap: 'clamp(8px, 2vw, 12px)', 
            marginBottom: 'clamp(12px, 3vw, 20px)' 
          }}>
            <div style={{ 
              padding: 'clamp(10px, 2.5vw, 14px)',
              backgroundColor: 'white',
              borderRadius: 'clamp(6px, 1.5vw, 8px)',
              border: '1px solid #eee',
              minHeight: '44px',
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'center'
            }}>
              <div style={{ fontSize: 'clamp(12px, 2.5vw, 14px)', color: '#666', marginBottom: '2px' }}>Date</div>
              <div style={{ fontWeight: '600', fontSize: 'clamp(14px, 3vw, 16px)' }}>{raceData.date}</div>
            </div>
            <div style={{ 
              padding: 'clamp(10px, 2.5vw, 14px)',
              backgroundColor: 'white',
              borderRadius: 'clamp(6px, 1.5vw, 8px)',
              border: '1px solid #eee',
              minHeight: '44px',
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'center'
            }}>
              <div style={{ fontSize: 'clamp(12px, 2.5vw, 14px)', color: '#666', marginBottom: '2px' }}>Distance</div>
              <div style={{ fontWeight: '600', fontSize: 'clamp(14px, 3vw, 16px)' }}>{raceData.distance}</div>
            </div>
            <div style={{ 
              padding: 'clamp(10px, 2.5vw, 14px)',
              backgroundColor: 'white',
              borderRadius: 'clamp(6px, 1.5vw, 8px)',
              border: '1px solid #eee',
              minHeight: '44px',
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'center'
            }}>
              <div style={{ fontSize: 'clamp(12px, 2.5vw, 14px)', color: '#666', marginBottom: '2px' }}>Location</div>
              <div style={{ fontWeight: '600', fontSize: 'clamp(14px, 3vw, 16px)' }}>{raceData.location}</div>
            </div>
            <div style={{ 
              padding: 'clamp(10px, 2.5vw, 14px)',
              backgroundColor: 'white',
              borderRadius: 'clamp(6px, 1.5vw, 8px)',
              border: '1px solid #eee',
              minHeight: '44px',
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'center'
            }}>
              <div style={{ fontSize: 'clamp(12px, 2.5vw, 14px)', color: '#666', marginBottom: '2px' }}>Registration Fee</div>
              <div style={{ fontWeight: '600', fontSize: 'clamp(14px, 3vw, 16px)', color: '#28a745' }}>
                {raceData.registrationFee === 0 ? 'FREE' : `$${raceData.registrationFee}`}
              </div>
            </div>
            <div style={{ 
              padding: 'clamp(10px, 2.5vw, 14px)',
              backgroundColor: 'white',
              borderRadius: 'clamp(6px, 1.5vw, 8px)',
              border: '1px solid #eee',
              minHeight: '44px',
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'center'
            }}>
              <div style={{ fontSize: 'clamp(12px, 2.5vw, 14px)', color: '#666', marginBottom: '2px' }}>Participants</div>
              <div style={{ fontWeight: '600', fontSize: 'clamp(14px, 3vw, 16px)' }}>{raceData.participantCount} registered</div>
            </div>
          </div>
          
          {/* Description */}
          <div style={{
            padding: 'clamp(12px, 3vw, 16px)',
            backgroundColor: 'white',
            borderRadius: 'clamp(6px, 1.5vw, 8px)',
            border: '1px solid #eee'
          }}>
            <h3 style={{ 
              marginBottom: 'clamp(8px, 2vw, 12px)', 
              color: '#333',
              fontSize: 'clamp(1rem, 3.5vw, 1.1rem)',
              fontWeight: '600'
            }}>About This Race</h3>
            <p style={{ 
              lineHeight: '1.6', 
              color: '#555',
              margin: 0,
              fontSize: 'clamp(14px, 3vw, 15px)'
            }}>{raceData.description}</p>
          </div>
        </>
      )}
    </div>
  );
};

export default RaceDescription;