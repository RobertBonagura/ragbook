import React, { useState } from 'react';

const HistoricalData = () => {
  const [viewMode, setViewMode] = useState('cards'); // 'cards' or 'table'
  const [isCollapsed, setIsCollapsed] = useState(false);

  const raceData = [
    { name: 'Digi', 2022: '27:00:00', 2023: 'Unknown', 2024: 'Unknown', 2025: '20:28:00', average: '23:44:00' },
    { name: 'Bobby', 2022: '23:30:00', 2023: 'DNR', 2024: 'DNR', 2025: '20:29:00', average: '21:59:30' },
    { name: 'Ronnie Bass', 2022: 'DNR', 2023: '21:41:00', 2024: '22:45:00', 2025: '20:34:00', average: '21:40:00' },
    { name: 'AB', 2022: 'DNR', 2023: 'DNR', 2024: 'DNR', 2025: '20:59:00', average: '20:59:00' },
    { name: 'Rags', 2022: '23:05:00', 2023: '21:36:00', 2024: '23:06:00', 2025: '21:05:00', average: '22:13:00' },
    { name: "O'Laughlin", 2022: 'DNR', 2023: 'DNF', 2024: 'DNR', 2025: '21:19:00', average: '21:19:00' },
    { name: 'Hudge', 2022: '24:00:00', 2023: 'Unknown', 2024: 'DNR', 2025: '24:06:00', average: '24:03:00' },
    { name: 'Colin', 2022: '31:00:00', 2023: 'Unknown', 2024: 'DNR', 2025: '32:55:00', average: '31:57:30' },
    { name: 'Frio', 2022: '19:54:00', 2023: '20:46:00', 2024: 'DNR', 2025: 'DNR', average: '20:20:00' },
    { name: 'Cuki', 2022: '27:00:00', 2023: 'DNR', 2024: 'DNR', 2025: 'DNR', average: '27:00:00' }
  ];

  const confirmedRacers2025 = [
    'Rags', 'Colin', 'AB', 'Olaughlin', 'Bobby', 'Sean Hudgins', 'Ronnie Bass', 'Nick Digirolamo'
  ];

  const getStatusStyle = (time) => {
    if (time === 'DNR') return { color: '#dc3545', fontWeight: 'bold' };
    if (time === 'DNF') return { color: '#fd7e14', fontWeight: 'bold' };
    if (time === 'Unknown') return { color: '#6c757d', fontStyle: 'italic' };
    return { color: '#28a745', fontWeight: 'bold' };
  };

  return (
    <div style={{
      border: '1px solid #ddd',
      borderRadius: 'clamp(8px, 2vw, 12px)',
      padding: 'clamp(12px, 4vw, 20px)',
      margin: 'clamp(12px, 3vw, 20px) clamp(8px, 2vw, 16px)',
      backgroundColor: '#fff',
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
        marginBottom: isCollapsed ? 0 : 'clamp(16px, 4vw, 24px)'
      }}>
        <div style={{ flex: 1, minWidth: '250px' }}>
          <h2 style={{ 
            margin: '0 0 clamp(8px, 2vw, 12px) 0', 
            color: '#333',
            fontSize: 'clamp(1.25rem, 5vw, 1.75rem)',
            lineHeight: '1.2'
          }}>RagRace Historical Data</h2>
          <p style={{ 
            margin: 0, 
            color: '#666', 
            fontSize: 'clamp(13px, 3vw, 15px)',
            lineHeight: '1.5'
          }}>
            Complete race history and performance data
            <br />
            <a href="https://docs.google.com/spreadsheets/d/1JKpXjREJOVRvX16o_Yu0A1ofgoWUBm0OimNsNacTFM0/edit?usp=sharing" 
               target="_blank" rel="noopener noreferrer" 
               style={{ 
                 color: '#007bff',
                 textDecoration: 'none',
                 fontSize: 'clamp(13px, 3vw, 15px)',
                 padding: 'clamp(4px, 1vw, 8px)',
                 display: 'inline-block',
                 marginTop: 'clamp(4px, 1vw, 8px)',
                 borderRadius: '4px',
                 backgroundColor: '#f8f9fa',
                 border: '1px solid #e9ecef'
               }}>
              📊 View Full Archives →
            </a>
          </p>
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
          title={isCollapsed ? 'Expand historical data' : 'Collapse historical data'}
        >
          {isCollapsed ? '📊' : '📈'}
        </button>
      </div>

      {/* Collapsible Content */}
      {!isCollapsed && (
        <>
          {/* View Mode Toggle */}
          <div style={{ 
            marginBottom: 'clamp(16px, 4vw, 24px)',
            display: 'flex',
            gap: 'clamp(8px, 2vw, 12px)',
            flexWrap: 'wrap'
          }}>
            <button
              onClick={() => setViewMode('cards')}
              style={{
                padding: 'clamp(8px, 2vw, 12px) clamp(12px, 3vw, 16px)',
                backgroundColor: viewMode === 'cards' ? '#007bff' : 'white',
                color: viewMode === 'cards' ? 'white' : '#007bff',
                border: '1px solid #007bff',
                borderRadius: 'clamp(6px, 1.5vw, 8px)',
                cursor: 'pointer',
                fontSize: 'clamp(12px, 2.5vw, 14px)',
                fontWeight: '600',
                minHeight: '44px',
                display: 'flex',
                alignItems: 'center'
              }}
            >
              📱 Card View
            </button>
            <button
              onClick={() => setViewMode('table')}
              style={{
                padding: 'clamp(8px, 2vw, 12px) clamp(12px, 3vw, 16px)',
                backgroundColor: viewMode === 'table' ? '#007bff' : 'white',
                color: viewMode === 'table' ? 'white' : '#007bff',
                border: '1px solid #007bff',
                borderRadius: 'clamp(6px, 1.5vw, 8px)',
                cursor: 'pointer',
                fontSize: 'clamp(12px, 2.5vw, 14px)',
                fontWeight: '600',
                minHeight: '44px',
                display: 'flex',
                alignItems: 'center'
              }}
            >
              📊 Table View
            </button>
          </div>

          {/* Card View (Mobile First) */}
          {viewMode === 'cards' && (
            <div style={{ 
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 300px), 1fr))',
              gap: 'clamp(12px, 3vw, 16px)',
              marginBottom: 'clamp(20px, 5vw, 30px)'
            }}>
              {raceData.map((runner, index) => (
                <div key={index} style={{
                  backgroundColor: 'white',
                  border: '1px solid #dee2e6',
                  borderRadius: 'clamp(8px, 2vw, 12px)',
                  padding: 'clamp(12px, 3vw, 16px)',
                  boxShadow: '0 2px 4px rgba(0,0,0,0.1)'
                }}>
                  <h4 style={{
                    margin: '0 0 clamp(8px, 2vw, 12px) 0',
                    fontSize: 'clamp(16px, 4vw, 18px)',
                    fontWeight: 'bold',
                    color: '#333'
                  }}>{runner.name}</h4>
                  
                  <div style={{
                    display: 'grid',
                    gridTemplateColumns: 'repeat(auto-fit, minmax(60px, 1fr))',
                    gap: 'clamp(6px, 1.5vw, 8px)',
                    marginBottom: 'clamp(8px, 2vw, 12px)'
                  }}>
                    {[2022, 2023, 2024, 2025].map(year => (
                      <div key={year} style={{
                        textAlign: 'center',
                        padding: 'clamp(4px, 1vw, 6px)',
                        backgroundColor: '#f8f9fa',
                        borderRadius: '4px'
                      }}>
                        <div style={{ 
                          fontSize: 'clamp(10px, 2vw, 12px)', 
                          color: '#666',
                          marginBottom: '2px'
                        }}>{year}</div>
                        <div style={{
                          fontSize: 'clamp(11px, 2.5vw, 13px)',
                          ...getStatusStyle(runner[year])
                        }}>{runner[year]}</div>
                      </div>
                    ))}
                  </div>
                  
                  <div style={{
                    textAlign: 'center',
                    padding: 'clamp(6px, 1.5vw, 8px)',
                    backgroundColor: '#e9ecef',
                    borderRadius: 'clamp(4px, 1vw, 6px)'
                  }}>
                    <div style={{ 
                      fontSize: 'clamp(11px, 2.5vw, 13px)', 
                      color: '#666',
                      marginBottom: '2px'
                    }}>Average</div>
                    <div style={{
                      fontSize: 'clamp(13px, 3vw, 15px)',
                      fontWeight: 'bold',
                      color: '#495057'
                    }}>{runner.average}</div>
                  </div>
                </div>
              ))}
            </div>
          )}

          {/* Table View (Desktop Optimized) */}
          {viewMode === 'table' && (
            <div style={{ overflowX: 'auto', marginBottom: 'clamp(20px, 5vw, 30px)' }}>
              <table style={{ 
                width: '100%', 
                borderCollapse: 'collapse',
                fontSize: 'clamp(12px, 2.5vw, 14px)',
                minWidth: '600px'
              }}>
                <thead>
                  <tr style={{ backgroundColor: '#f8f9fa' }}>
                    <th style={{ 
                      padding: 'clamp(8px, 2vw, 12px)', 
                      textAlign: 'left', 
                      borderBottom: '2px solid #dee2e6',
                      fontSize: 'clamp(12px, 2.5vw, 14px)',
                      fontWeight: '600'
                    }}>Runner</th>
                    <th style={{ 
                      padding: 'clamp(8px, 2vw, 12px)', 
                      textAlign: 'center', 
                      borderBottom: '2px solid #dee2e6',
                      fontSize: 'clamp(12px, 2.5vw, 14px)',
                      fontWeight: '600'
                    }}>2022</th>
                    <th style={{ 
                      padding: 'clamp(8px, 2vw, 12px)', 
                      textAlign: 'center', 
                      borderBottom: '2px solid #dee2e6',
                      fontSize: 'clamp(12px, 2.5vw, 14px)',
                      fontWeight: '600'
                    }}>2023</th>
                    <th style={{ 
                      padding: 'clamp(8px, 2vw, 12px)', 
                      textAlign: 'center', 
                      borderBottom: '2px solid #dee2e6',
                      fontSize: 'clamp(12px, 2.5vw, 14px)',
                      fontWeight: '600'
                    }}>2024</th>
                    <th style={{ 
                      padding: 'clamp(8px, 2vw, 12px)', 
                      textAlign: 'center', 
                      borderBottom: '2px solid #dee2e6',
                      fontSize: 'clamp(12px, 2.5vw, 14px)',
                      fontWeight: '600'
                    }}>2025</th>
                    <th style={{ 
                      padding: 'clamp(8px, 2vw, 12px)', 
                      textAlign: 'center', 
                      borderBottom: '2px solid #dee2e6', 
                      backgroundColor: '#e9ecef',
                      fontSize: 'clamp(12px, 2.5vw, 14px)',
                      fontWeight: '600'
                    }}>Average</th>
                  </tr>
                </thead>
                <tbody>
                  {raceData.map((runner, index) => (
                    <tr key={index} style={{ 
                      borderBottom: '1px solid #dee2e6',
                      backgroundColor: index % 2 === 0 ? '#f8f9fa' : 'white'
                    }}>
                      <td style={{ 
                        padding: 'clamp(6px, 1.5vw, 10px)', 
                        fontWeight: 'bold',
                        fontSize: 'clamp(12px, 2.5vw, 14px)'
                      }}>{runner.name}</td>
                      <td style={{ 
                        padding: 'clamp(6px, 1.5vw, 10px)', 
                        textAlign: 'center',
                        fontSize: 'clamp(11px, 2.5vw, 13px)',
                        ...getStatusStyle(runner[2022]) 
                      }}>{runner[2022]}</td>
                      <td style={{ 
                        padding: 'clamp(6px, 1.5vw, 10px)', 
                        textAlign: 'center',
                        fontSize: 'clamp(11px, 2.5vw, 13px)',
                        ...getStatusStyle(runner[2023]) 
                      }}>{runner[2023]}</td>
                      <td style={{ 
                        padding: 'clamp(6px, 1.5vw, 10px)', 
                        textAlign: 'center',
                        fontSize: 'clamp(11px, 2.5vw, 13px)',
                        ...getStatusStyle(runner[2024]) 
                      }}>{runner[2024]}</td>
                      <td style={{ 
                        padding: 'clamp(6px, 1.5vw, 10px)', 
                        textAlign: 'center',
                        fontSize: 'clamp(11px, 2.5vw, 13px)',
                        ...getStatusStyle(runner[2025]) 
                      }}>{runner[2025]}</td>
                      <td style={{ 
                        padding: 'clamp(6px, 1.5vw, 10px)', 
                        textAlign: 'center', 
                        backgroundColor: '#e9ecef',
                        fontWeight: 'bold',
                        color: '#495057',
                        fontSize: 'clamp(12px, 2.5vw, 14px)'
                      }}>{runner.average}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}

          <div>
            <h3 style={{ 
              color: '#333', 
              marginBottom: 'clamp(8px, 2vw, 12px)',
              fontSize: 'clamp(1rem, 3.5vw, 1.1rem)',
              fontWeight: '600'
            }}>2025 Confirmed Racers</h3>
            <div style={{ 
              display: 'flex', 
              flexWrap: 'wrap', 
              gap: 'clamp(6px, 1.5vw, 10px)'
            }}>
              {confirmedRacers2025.map((racer, index) => (
                <span key={index} style={{
                  padding: 'clamp(6px, 1.5vw, 8px) clamp(10px, 2.5vw, 14px)',
                  backgroundColor: '#28a745',
                  color: 'white',
                  borderRadius: 'clamp(12px, 3vw, 18px)',
                  fontSize: 'clamp(11px, 2.5vw, 13px)',
                  fontWeight: 'bold',
                  minHeight: '32px',
                  display: 'flex',
                  alignItems: 'center',
                  whiteSpace: 'nowrap'
                }}>
                  {racer}
                </span>
              ))}
            </div>
            <p style={{ 
              margin: 'clamp(8px, 2vw, 12px) 0 0 0', 
              color: '#666', 
              fontSize: 'clamp(11px, 2.5vw, 13px)',
              lineHeight: '1.4'
            }}>
              <strong>Legend:</strong> DNR = Did Not Race, DNF = Did Not Finish
            </p>
          </div>
        </>
      )}
    </div>
  );
};

export default HistoricalData;