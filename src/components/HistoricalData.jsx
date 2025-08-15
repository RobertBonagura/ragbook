import React from 'react';

const HistoricalData = () => {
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
      borderRadius: '8px',
      padding: '20px',
      margin: '20px 0',
      backgroundColor: '#fff'
    }}>
      <div style={{ marginBottom: '20px' }}>
        <h2 style={{ margin: 0, color: '#333', marginBottom: '10px' }}>RagRace Historical Data</h2>
        <p style={{ margin: 0, color: '#666', fontSize: '14px' }}>
          Complete race history and performance data
          <br />
          <a href="https://docs.google.com/spreadsheets/d/1JKpXjREJOVRvX16o_Yu0A1ofgoWUBm0OimNsNacTFM0/edit?usp=sharing" 
             target="_blank" rel="noopener noreferrer" style={{ color: '#007bff' }}>
            View Full Archives →
          </a>
        </p>
      </div>

      <div style={{ overflowX: 'auto', marginBottom: '30px' }}>
        <table style={{ 
          width: '100%', 
          borderCollapse: 'collapse',
          fontSize: '14px'
        }}>
          <thead>
            <tr style={{ backgroundColor: '#f8f9fa' }}>
              <th style={{ padding: '12px', textAlign: 'left', borderBottom: '2px solid #dee2e6' }}>Runner</th>
              <th style={{ padding: '12px', textAlign: 'center', borderBottom: '2px solid #dee2e6' }}>2022</th>
              <th style={{ padding: '12px', textAlign: 'center', borderBottom: '2px solid #dee2e6' }}>2023</th>
              <th style={{ padding: '12px', textAlign: 'center', borderBottom: '2px solid #dee2e6' }}>2024</th>
              <th style={{ padding: '12px', textAlign: 'center', borderBottom: '2px solid #dee2e6' }}>2025</th>
              <th style={{ padding: '12px', textAlign: 'center', borderBottom: '2px solid #dee2e6', backgroundColor: '#e9ecef' }}>Average</th>
            </tr>
          </thead>
          <tbody>
            {raceData.map((runner, index) => (
              <tr key={index} style={{ 
                borderBottom: '1px solid #dee2e6',
                backgroundColor: index % 2 === 0 ? '#f8f9fa' : 'white'
              }}>
                <td style={{ padding: '10px', fontWeight: 'bold' }}>{runner.name}</td>
                <td style={{ padding: '10px', textAlign: 'center', ...getStatusStyle(runner[2022]) }}>{runner[2022]}</td>
                <td style={{ padding: '10px', textAlign: 'center', ...getStatusStyle(runner[2023]) }}>{runner[2023]}</td>
                <td style={{ padding: '10px', textAlign: 'center', ...getStatusStyle(runner[2024]) }}>{runner[2024]}</td>
                <td style={{ padding: '10px', textAlign: 'center', ...getStatusStyle(runner[2025]) }}>{runner[2025]}</td>
                <td style={{ 
                  padding: '10px', 
                  textAlign: 'center', 
                  backgroundColor: '#e9ecef',
                  fontWeight: 'bold',
                  color: '#495057'
                }}>{runner.average}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div>
        <h3 style={{ color: '#333', marginBottom: '10px' }}>2025 Confirmed Racers</h3>
        <div style={{ 
          display: 'flex', 
          flexWrap: 'wrap', 
          gap: '8px'
        }}>
          {confirmedRacers2025.map((racer, index) => (
            <span key={index} style={{
              padding: '5px 12px',
              backgroundColor: '#28a745',
              color: 'white',
              borderRadius: '15px',
              fontSize: '12px',
              fontWeight: 'bold'
            }}>
              {racer}
            </span>
          ))}
        </div>
        <p style={{ 
          margin: '10px 0 0 0', 
          color: '#666', 
          fontSize: '12px' 
        }}>
          <strong>Legend:</strong> DNR = Did Not Race, DNF = Did Not Finish
        </p>
      </div>
    </div>
  );
};

export default HistoricalData;