import React, { useState } from 'react';

const BettingBoard = () => {
  const [activeTab, setActiveTab] = useState('live');

  const highRollers = [
    { name: 'Cuki', amount: 130.00 },
    { name: 'Bobby', amount: 70.00 },
    { name: "O'Laughlin", amount: 70.00 },
    { name: 'Rags', amount: 57.50 },
    { name: 'AB', amount: 52.50 },
    { name: 'Digi', amount: 40.00 }
  ];

  const liveBets = [
    { id: '003', bettor: 'Bobby', description: "O'Laughlin either runs faster than 22:50 or DNF", odds: '+250', stake: '$10.00', status: 'OPEN' },
    { id: '004', bettor: 'Rags-AB', description: 'Rags AND AB finish Podium (Top 3) (Jay Frio excluded from bet)', odds: '+250', stake: '$50.00', status: 'PARTIAL', remaining: '$20.00' },
    { id: '015', bettor: 'Cuki', description: 'Time between last place and 2nd last place >2m30s', odds: '+200', stake: '$20.00', status: 'OPEN' },
    { id: '016', bettor: 'Rags', description: "O'Laughlin beats Digi (DNF counts as losing)", odds: 'Even', stake: '$10.00', status: 'OPEN' },
    { id: '017', bettor: 'Rags', description: 'DeNuz on OneWheel finishes faster than 18:30', odds: 'Even', stake: '$5.00', status: 'OPEN' },
    { id: '018', bettor: 'Rags', description: '5+ people finish faster than 22:00', odds: '+200', stake: '$10.00', status: 'PARTIAL', remaining: '$5.00' },
    { id: '019', bettor: 'Cuki', description: 'Hudge finishes 2nd-last place (DNFs excluded from placing)', odds: 'Even', stake: '$10.00', status: 'OPEN' },
    { id: '020', bettor: 'Cuki', description: 'Sum of O\'Laughlin and AB places > 6', odds: '+200', stake: '$40.00', status: 'OPEN', remaining: '$30.00' },
    { id: '021', bettor: 'Cuki', description: 'Digi to beat AB straight up (DNF counts as losing)', odds: '+250', stake: '$40.00', status: 'OPEN' }
  ];

  const settlements = [
    { bettor: 'Cuki', totalOwed: 210.00, status: 'Paid' },
    { bettor: 'Rags', totalOwed: 77.50, status: 'Paid' },
    { bettor: 'AB', totalOwed: 62.50, status: 'Paid' },
    { bettor: 'Digi', totalOwed: 35.00, status: 'Paid' },
    { bettor: 'Bobby', totalOwed: 25.00, status: 'Paid' },
    { bettor: "O'Laughlin", totalOwed: 10.00, status: 'Paid' }
  ];

  const profitLoss = [
    { bettor: 'Cuki', amount: 80.00, type: 'profit' },
    { bettor: 'Rags', amount: 20.00, type: 'profit' },
    { bettor: 'AB', amount: 10.00, type: 'profit' },
    { bettor: 'Digi', amount: -5.00, type: 'loss' },
    { bettor: 'Bobby', amount: -45.00, type: 'loss' },
    { bettor: "O'Laughlin", amount: -60.00, type: 'loss' }
  ];

  const getStatusColor = (status) => {
    switch (status) {
      case 'OPEN': return '#28a745';
      case 'PARTIAL': return '#ffc107';
      case 'MATCHED': return '#17a2b8';
      case 'WITHDRAWN': return '#dc3545';
      default: return '#6c757d';
    }
  };

  return (
    <div style={{
      border: '1px solid #ddd',
      borderRadius: '8px',
      padding: '20px',
      margin: '20px 0',
      backgroundColor: '#fff'
    }}>
      <h2 style={{ color: '#333', marginBottom: '20px' }}>RagBook Betting Board</h2>
      
      {/* Tab Navigation */}
      <div style={{ marginBottom: '20px', borderBottom: '2px solid #eee' }}>
        <button
          onClick={() => setActiveTab('live')}
          style={{
            padding: '10px 20px',
            marginRight: '10px',
            backgroundColor: activeTab === 'live' ? '#007bff' : 'transparent',
            color: activeTab === 'live' ? 'white' : '#007bff',
            border: 'none',
            borderBottom: activeTab === 'live' ? '2px solid #007bff' : 'none',
            cursor: 'pointer'
          }}
        >
          Live Bets
        </button>
        <button
          onClick={() => setActiveTab('leaderboard')}
          style={{
            padding: '10px 20px',
            marginRight: '10px',
            backgroundColor: activeTab === 'leaderboard' ? '#007bff' : 'transparent',
            color: activeTab === 'leaderboard' ? 'white' : '#007bff',
            border: 'none',
            borderBottom: activeTab === 'leaderboard' ? '2px solid #007bff' : 'none',
            cursor: 'pointer'
          }}
        >
          High Rollers
        </button>
        <button
          onClick={() => setActiveTab('results')}
          style={{
            padding: '10px 20px',
            backgroundColor: activeTab === 'results' ? '#007bff' : 'transparent',
            color: activeTab === 'results' ? 'white' : '#007bff',
            border: 'none',
            borderBottom: activeTab === 'results' ? '2px solid #007bff' : 'none',
            cursor: 'pointer'
          }}
        >
          Results
        </button>
      </div>

      {/* Live Bets Tab */}
      {activeTab === 'live' && (
        <div>
          <h3 style={{ color: '#555', marginBottom: '15px' }}>Active Betting Opportunities</h3>
          <div style={{ overflowX: 'auto' }}>
            <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: '14px' }}>
              <thead>
                <tr style={{ backgroundColor: '#f8f9fa' }}>
                  <th style={{ padding: '10px', textAlign: 'left', borderBottom: '2px solid #dee2e6' }}>ID</th>
                  <th style={{ padding: '10px', textAlign: 'left', borderBottom: '2px solid #dee2e6' }}>Bettor</th>
                  <th style={{ padding: '10px', textAlign: 'left', borderBottom: '2px solid #dee2e6' }}>Bet Description</th>
                  <th style={{ padding: '10px', textAlign: 'center', borderBottom: '2px solid #dee2e6' }}>Odds</th>
                  <th style={{ padding: '10px', textAlign: 'center', borderBottom: '2px solid #dee2e6' }}>Stake</th>
                  <th style={{ padding: '10px', textAlign: 'center', borderBottom: '2px solid #dee2e6' }}>Status</th>
                </tr>
              </thead>
              <tbody>
                {liveBets.map((bet, index) => (
                  <tr key={index} style={{ 
                    borderBottom: '1px solid #dee2e6',
                    backgroundColor: index % 2 === 0 ? '#f8f9fa' : 'white'
                  }}>
                    <td style={{ padding: '8px', fontWeight: 'bold' }}>{bet.id}</td>
                    <td style={{ padding: '8px' }}>{bet.bettor}</td>
                    <td style={{ padding: '8px', maxWidth: '300px' }}>{bet.description}</td>
                    <td style={{ padding: '8px', textAlign: 'center', fontWeight: 'bold' }}>{bet.odds}</td>
                    <td style={{ padding: '8px', textAlign: 'center' }}>{bet.stake}</td>
                    <td style={{ padding: '8px', textAlign: 'center' }}>
                      <span style={{
                        padding: '4px 8px',
                        borderRadius: '12px',
                        fontSize: '12px',
                        fontWeight: 'bold',
                        backgroundColor: getStatusColor(bet.status),
                        color: 'white'
                      }}>
                        {bet.status}
                      </span>
                      {bet.remaining && (
                        <div style={{ fontSize: '11px', marginTop: '4px' }}>
                          Remaining: {bet.remaining}
                        </div>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* High Rollers Tab */}
      {activeTab === 'leaderboard' && (
        <div>
          <h3 style={{ color: '#555', marginBottom: '15px' }}>High Roller Leaderboard</h3>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '15px' }}>
            {highRollers.map((roller, index) => (
              <div key={index} style={{
                padding: '15px',
                backgroundColor: index === 0 ? '#ffd700' : index === 1 ? '#c0c0c0' : index === 2 ? '#cd7f32' : '#f8f9fa',
                borderRadius: '8px',
                textAlign: 'center',
                border: '1px solid #dee2e6'
              }}>
                <div style={{ fontSize: '18px', fontWeight: 'bold', marginBottom: '5px' }}>
                  {index === 0 && '🥇'} {index === 1 && '🥈'} {index === 2 && '🥉'}
                  {roller.name}
                </div>
                <div style={{ fontSize: '20px', fontWeight: 'bold', color: '#28a745' }}>
                  ${roller.amount.toFixed(2)}
                </div>
              </div>
            ))}
          </div>
          
          <div style={{ marginTop: '30px' }}>
            <h4 style={{ color: '#555' }}>Profit/Loss Summary</h4>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(150px, 1fr))', gap: '10px' }}>
              {profitLoss.map((result, index) => (
                <div key={index} style={{
                  padding: '10px',
                  backgroundColor: result.type === 'profit' ? '#d4edda' : '#f8d7da',
                  borderRadius: '6px',
                  textAlign: 'center'
                }}>
                  <div style={{ fontWeight: 'bold' }}>{result.bettor}</div>
                  <div style={{ 
                    fontSize: '16px', 
                    fontWeight: 'bold',
                    color: result.type === 'profit' ? '#28a745' : '#dc3545'
                  }}>
                    {result.type === 'profit' ? '+' : ''}${result.amount.toFixed(2)}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* Results Tab */}
      {activeTab === 'results' && (
        <div>
          <h3 style={{ color: '#555', marginBottom: '15px' }}>Settlement Results</h3>
          <div style={{ overflowX: 'auto' }}>
            <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: '14px' }}>
              <thead>
                <tr style={{ backgroundColor: '#f8f9fa' }}>
                  <th style={{ padding: '12px', textAlign: 'left', borderBottom: '2px solid #dee2e6' }}>Bettor</th>
                  <th style={{ padding: '12px', textAlign: 'right', borderBottom: '2px solid #dee2e6' }}>Total Owed</th>
                  <th style={{ padding: '12px', textAlign: 'center', borderBottom: '2px solid #dee2e6' }}>Status</th>
                </tr>
              </thead>
              <tbody>
                {settlements.map((settlement, index) => (
                  <tr key={index} style={{
                    borderBottom: '1px solid #dee2e6',
                    backgroundColor: index % 2 === 0 ? '#f8f9fa' : 'white'
                  }}>
                    <td style={{ padding: '10px', fontWeight: 'bold' }}>{settlement.bettor}</td>
                    <td style={{ padding: '10px', textAlign: 'right', fontWeight: 'bold' }}>
                      ${settlement.totalOwed.toFixed(2)}
                    </td>
                    <td style={{ padding: '10px', textAlign: 'center' }}>
                      <span style={{
                        padding: '4px 12px',
                        borderRadius: '15px',
                        fontSize: '12px',
                        fontWeight: 'bold',
                        backgroundColor: '#28a745',
                        color: 'white'
                      }}>
                        {settlement.status}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  );
};

export default BettingBoard;