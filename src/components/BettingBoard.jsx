import React, { useState } from 'react';

const BettingBoard = () => {
  const [activeTab, setActiveTab] = useState('live');
  const [selectedBettor, setSelectedBettor] = useState(null);
  const [showTransactionModal, setShowTransactionModal] = useState(false);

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

  // Detailed transaction data for each bettor
  const transactionDetails = {
    'Cuki': [
      { matchId: '003', description: 'Rags AND AB finish Podium (Top 3)', type: 'Loss', amount: -35.00, opponent: 'Rags' },
      { matchId: '004', description: 'Rags AND AB finish Podium (Top 3)', type: 'Loss', amount: -35.00, opponent: 'AB' },
      { matchId: '005', description: "O'Laughlin, Rags, AB take Podium any order", type: 'Loss', amount: -75.00, opponent: "O'Laughlin" },
      { matchId: '006', description: "O'Laughlin, Rags, AB take Podium any order", type: 'Loss', amount: -25.00, opponent: 'Bobby' },
      { matchId: '008', description: 'Digi beats O\'Laughlin', type: 'Win', amount: +35.00, opponent: "O'Laughlin" },
      { matchId: '009', description: "Sum of O'Laughlin and AB places > 6", type: 'Win', amount: +30.00, opponent: "O'Laughlin" },
      { matchId: '012', description: 'Rags AND AB finish Podium (Top 3)', type: 'Loss', amount: -17.50, opponent: 'Rags' },
      { matchId: '013', description: 'Rags AND AB finish Podium (Top 3)', type: 'Loss', amount: -17.50, opponent: 'AB' }
    ],
    'Rags': [
      { matchId: '001', description: 'Bobby finishes ahead of all men (partial 1/2)', type: 'Win', amount: +37.50, opponent: 'Bobby', note: 'Won Bobby\'s $25 + $37.50 payout' },
      { matchId: '003', description: 'Rags AND AB finish Podium (Top 3) vs Cuki', type: 'Win', amount: +35.00, opponent: 'Cuki', note: 'Risked $10, won $35' },
      { matchId: '012', description: 'Rags AND AB finish Podium (Top 3) vs Digi', type: 'Win', amount: +17.50, opponent: 'Digi', note: 'Risked $5, won $17.50' },
      { matchId: '014', description: 'Rags beats Digi straight up', type: 'Win', amount: +15.00, opponent: 'Digi', note: '2 Shark Shots bet' },
      { matchId: '018', description: '5+ people finish faster than 22:00', type: 'Loss', amount: -5.00, opponent: 'Digi', note: 'Partial: $5 of $10 stake' }
    ],
    'AB': [
      { matchId: '002', description: 'Bobby finishes ahead of all men (partial 2/2)', type: 'Win', amount: +37.50, opponent: 'Bobby', note: 'Won Bobby\'s $25 + $37.50 payout' },
      { matchId: '004', description: 'Rags AND AB finish Podium (Top 3) vs Cuki', type: 'Win', amount: +35.00, opponent: 'Cuki', note: 'Risked $10, won $35' },
      { matchId: '013', description: 'Rags AND AB finish Podium (Top 3) vs Digi', type: 'Loss', amount: -17.50, opponent: 'Digi', note: 'Lost $5, paid $17.50' }
    ],
    'Digi': [
      { matchId: '007', description: 'Kevin does not run faster than 22:30', type: 'Win', amount: +10.00, opponent: "O'Laughlin", note: 'Risked $5, won $10' },
      { matchId: '008', description: 'Digi beats O\'Laughlin', type: 'Loss', amount: -25.00, opponent: 'Cuki', note: 'Lost bet, paid $25' },
      { matchId: '010', description: 'Hudge finishes under 24:20 (vs Hudge)', type: 'Loss', amount: -2.00, opponent: 'Hudge', note: '2 Drinks equivalent' },
      { matchId: '011', description: 'Hudge finishes under 24:20 (vs DeNuzzo)', type: 'Loss', amount: -2.00, opponent: 'DeNuzzo', note: '2 Drinks equivalent' },
      { matchId: '012', description: 'Rags AND AB finish Podium (Top 3) vs Rags', type: 'Win', amount: +12.50, opponent: 'Rags', note: 'Won $5 bet, received $12.50' },
      { matchId: '013', description: 'Rags AND AB finish Podium (Top 3) vs AB', type: 'Win', amount: +12.50, opponent: 'AB', note: 'Won $5 bet, received $12.50' },
      { matchId: '014', description: 'Rags beats Digi straight up', type: 'Loss', amount: -15.00, opponent: 'Rags', note: '2 Shark Shots bet lost' },
      { matchId: '015', description: 'Jay buys lunch for anyone who beats 20:46', type: 'Win', amount: 0, opponent: 'Frio', note: 'Free Lunch' },
      { matchId: '018', description: '5+ people finish faster than 22:00', type: 'Win', amount: +10.00, opponent: 'Rags', note: 'Won $5 partial bet, received $15 total' }
    ],
    'Bobby': [
      { matchId: '001', description: 'Bobby finishes ahead of all men (partial 1/2)', type: 'Loss', amount: -25.00, opponent: 'Rags', note: 'Lost $25, paid $37.50' },
      { matchId: '002', description: 'Bobby finishes ahead of all men (partial 2/2)', type: 'Loss', amount: -25.00, opponent: 'AB', note: 'Lost $25, paid $37.50' },
      { matchId: '006', description: "O'Laughlin, Rags, AB take Podium any order", type: 'Win', amount: +25.00, opponent: 'Cuki' },
      { matchId: '016', description: 'Jay buys lunch for anyone who beats 20:46', type: 'Win', amount: 0, opponent: 'Frio', note: 'Free Lunch' }
    ],
    "O'Laughlin": [
      { matchId: '005', description: "O'Laughlin, Rags, AB take Podium any order", type: 'Win', amount: +75.00, opponent: 'Cuki' },
      { matchId: '007', description: 'Kevin does not run faster than 22:30', type: 'Loss', amount: -10.00, opponent: 'Digi' },
      { matchId: '008', description: 'Digi beats O\'Laughlin', type: 'Win', amount: +35.00, opponent: 'Cuki' },
      { matchId: '009', description: "Sum of O'Laughlin and AB places > 6", type: 'Loss', amount: -30.00, opponent: 'Cuki' }
    ]
  };

  const handleSettlementClick = (bettor) => {
    setSelectedBettor(bettor);
    setShowTransactionModal(true);
  };

  const closeModal = () => {
    setShowTransactionModal(false);
    setSelectedBettor(null);
  };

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
      borderRadius: 'clamp(8px, 2vw, 12px)',
      padding: 'clamp(12px, 4vw, 20px)',
      margin: 'clamp(12px, 3vw, 20px) clamp(8px, 2vw, 16px)',
      backgroundColor: '#fff',
      maxWidth: '100%',
      boxSizing: 'border-box'
    }}>
      <h2 style={{ 
        color: '#333', 
        marginBottom: 'clamp(16px, 4vw, 24px)',
        fontSize: 'clamp(1.25rem, 5vw, 1.75rem)',
        lineHeight: '1.2'
      }}>RagBook Betting Board</h2>
      
      {/* Tab Navigation - Mobile First */}
      <div style={{ 
        marginBottom: 'clamp(16px, 4vw, 24px)', 
        borderBottom: '2px solid #eee',
        overflowX: 'auto',
        scrollbarWidth: 'none',
        msOverflowStyle: 'none'
      }}>
        <div style={{
          display: 'flex',
          minWidth: 'max-content',
          gap: 'clamp(4px, 1vw, 8px)'
        }}>
          <button
            onClick={() => setActiveTab('live')}
            style={{
              padding: 'clamp(10px, 2.5vw, 14px) clamp(16px, 4vw, 20px)',
              backgroundColor: activeTab === 'live' ? '#007bff' : 'transparent',
              color: activeTab === 'live' ? 'white' : '#007bff',
              border: 'none',
              borderBottom: activeTab === 'live' ? '3px solid #007bff' : '3px solid transparent',
              cursor: 'pointer',
              fontSize: 'clamp(13px, 3vw, 15px)',
              fontWeight: '600',
              minHeight: '44px',
              display: 'flex',
              alignItems: 'center',
              whiteSpace: 'nowrap',
              borderRadius: 'clamp(6px, 1.5vw, 8px) clamp(6px, 1.5vw, 8px) 0 0'
            }}
          >
            🎯 Live Bets
          </button>
          <button
            onClick={() => setActiveTab('leaderboard')}
            style={{
              padding: 'clamp(10px, 2.5vw, 14px) clamp(16px, 4vw, 20px)',
              backgroundColor: activeTab === 'leaderboard' ? '#007bff' : 'transparent',
              color: activeTab === 'leaderboard' ? 'white' : '#007bff',
              border: 'none',
              borderBottom: activeTab === 'leaderboard' ? '3px solid #007bff' : '3px solid transparent',
              cursor: 'pointer',
              fontSize: 'clamp(13px, 3vw, 15px)',
              fontWeight: '600',
              minHeight: '44px',
              display: 'flex',
              alignItems: 'center',
              whiteSpace: 'nowrap',
              borderRadius: 'clamp(6px, 1.5vw, 8px) clamp(6px, 1.5vw, 8px) 0 0'
            }}
          >
            🏆 High Rollers
          </button>
          <button
            onClick={() => setActiveTab('results')}
            style={{
              padding: 'clamp(10px, 2.5vw, 14px) clamp(16px, 4vw, 20px)',
              backgroundColor: activeTab === 'results' ? '#007bff' : 'transparent',
              color: activeTab === 'results' ? 'white' : '#007bff',
              border: 'none',
              borderBottom: activeTab === 'results' ? '3px solid #007bff' : '3px solid transparent',
              cursor: 'pointer',
              fontSize: 'clamp(13px, 3vw, 15px)',
              fontWeight: '600',
              minHeight: '44px',
              display: 'flex',
              alignItems: 'center',
              whiteSpace: 'nowrap',
              borderRadius: 'clamp(6px, 1.5vw, 8px) clamp(6px, 1.5vw, 8px) 0 0'
            }}
          >
            💰 Results
          </button>
        </div>
      </div>

      {/* Live Bets Tab - Card Layout for Mobile */}
      {activeTab === 'live' && (
        <div>
          <h3 style={{ 
            color: '#555', 
            marginBottom: 'clamp(12px, 3vw, 18px)',
            fontSize: 'clamp(1rem, 3.5vw, 1.1rem)',
            fontWeight: '600'
          }}>Active Betting Opportunities</h3>
          
          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 320px), 1fr))',
            gap: 'clamp(12px, 3vw, 16px)'
          }}>
            {liveBets.map((bet, index) => (
              <div key={index} style={{
                backgroundColor: 'white',
                border: '1px solid #dee2e6',
                borderRadius: 'clamp(8px, 2vw, 12px)',
                padding: 'clamp(14px, 3.5vw, 18px)',
                position: 'relative'
              }}>
                {/* Bet Header */}
                <div style={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'flex-start',
                  marginBottom: 'clamp(8px, 2vw, 12px)',
                  flexWrap: 'wrap',
                  gap: 'clamp(6px, 1.5vw, 8px)'
                }}>
                  <span style={{
                    fontSize: 'clamp(12px, 2.5vw, 14px)',
                    fontWeight: 'bold',
                    color: '#666',
                    backgroundColor: '#f8f9fa',
                    padding: '4px 8px',
                    borderRadius: '4px'
                  }}>
                    #{bet.id}
                  </span>
                  <span style={{
                    padding: 'clamp(4px, 1vw, 6px) clamp(8px, 2vw, 10px)',
                    borderRadius: 'clamp(8px, 2vw, 12px)',
                    fontSize: 'clamp(10px, 2vw, 12px)',
                    fontWeight: 'bold',
                    backgroundColor: getStatusColor(bet.status),
                    color: 'white'
                  }}>
                    {bet.status}
                  </span>
                </div>

                {/* Bettor */}
                <div style={{
                  fontSize: 'clamp(14px, 3vw, 16px)',
                  fontWeight: 'bold',
                  color: '#333',
                  marginBottom: 'clamp(6px, 1.5vw, 8px)'
                }}>
                  {bet.bettor}
                </div>

                {/* Description */}
                <p style={{
                  fontSize: 'clamp(13px, 2.8vw, 15px)',
                  lineHeight: '1.4',
                  color: '#555',
                  margin: '0 0 clamp(10px, 2.5vw, 12px) 0'
                }}>
                  {bet.description}
                </p>

                {/* Bet Details */}
                <div style={{
                  display: 'grid',
                  gridTemplateColumns: 'repeat(auto-fit, minmax(80px, 1fr))',
                  gap: 'clamp(8px, 2vw, 12px)',
                  padding: 'clamp(8px, 2vw, 12px)',
                  backgroundColor: '#f8f9fa',
                  borderRadius: 'clamp(6px, 1.5vw, 8px)'
                }}>
                  <div style={{ textAlign: 'center' }}>
                    <div style={{ 
                      fontSize: 'clamp(11px, 2.2vw, 13px)', 
                      color: '#666',
                      marginBottom: '2px'
                    }}>Odds</div>
                    <div style={{ 
                      fontSize: 'clamp(13px, 2.8vw, 15px)', 
                      fontWeight: 'bold',
                      color: '#333'
                    }}>{bet.odds}</div>
                  </div>
                  <div style={{ textAlign: 'center' }}>
                    <div style={{ 
                      fontSize: 'clamp(11px, 2.2vw, 13px)', 
                      color: '#666',
                      marginBottom: '2px'
                    }}>Stake</div>
                    <div style={{ 
                      fontSize: 'clamp(13px, 2.8vw, 15px)', 
                      fontWeight: 'bold',
                      color: '#28a745'
                    }}>{bet.stake}</div>
                  </div>
                  {bet.remaining && (
                    <div style={{ textAlign: 'center' }}>
                      <div style={{ 
                        fontSize: 'clamp(11px, 2.2vw, 13px)', 
                        color: '#666',
                        marginBottom: '2px'
                      }}>Remaining</div>
                      <div style={{ 
                        fontSize: 'clamp(13px, 2.8vw, 15px)', 
                        fontWeight: 'bold',
                        color: '#ffc107'
                      }}>{bet.remaining}</div>
                    </div>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* High Rollers Tab */}
      {activeTab === 'leaderboard' && (
        <div>
          <h3 style={{ 
            color: '#555', 
            marginBottom: 'clamp(12px, 3vw, 18px)',
            fontSize: 'clamp(1rem, 3.5vw, 1.1rem)',
            fontWeight: '600'
          }}>High Roller Leaderboard</h3>
          
          <div style={{ 
            display: 'grid', 
            gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 180px), 1fr))', 
            gap: 'clamp(12px, 3vw, 16px)',
            marginBottom: 'clamp(20px, 5vw, 30px)'
          }}>
            {highRollers.map((roller, index) => (
              <div key={index} style={{
                padding: 'clamp(14px, 3.5vw, 18px)',
                backgroundColor: index === 0 ? '#ffd700' : index === 1 ? '#c0c0c0' : index === 2 ? '#cd7f32' : '#f8f9fa',
                borderRadius: 'clamp(8px, 2vw, 12px)',
                textAlign: 'center',
                border: '1px solid #dee2e6',
                minHeight: '100px',
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'center'
              }}>
                <div style={{ 
                  fontSize: 'clamp(16px, 4vw, 20px)', 
                  fontWeight: 'bold', 
                  marginBottom: 'clamp(4px, 1vw, 6px)',
                  color: index < 3 ? '#333' : '#555'
                }}>
                  {index === 0 && '🥇'} {index === 1 && '🥈'} {index === 2 && '🥉'}
                  <div style={{ marginTop: '4px' }}>{roller.name}</div>
                </div>
                <div style={{ 
                  fontSize: 'clamp(18px, 4.5vw, 22px)', 
                  fontWeight: 'bold', 
                  color: '#28a745' 
                }}>
                  ${roller.amount.toFixed(2)}
                </div>
              </div>
            ))}
          </div>
          
          <div>
            <h4 style={{ 
              color: '#555',
              fontSize: 'clamp(0.9rem, 3vw, 1rem)',
              fontWeight: '600',
              marginBottom: 'clamp(10px, 2.5vw, 14px)'
            }}>Profit/Loss Summary</h4>
            <div style={{ 
              display: 'grid', 
              gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 140px), 1fr))', 
              gap: 'clamp(8px, 2vw, 12px)' 
            }}>
              {profitLoss.map((result, index) => (
                <div key={index} style={{
                  padding: 'clamp(10px, 2.5vw, 14px)',
                  backgroundColor: result.type === 'profit' ? '#d4edda' : '#f8d7da',
                  borderRadius: 'clamp(6px, 1.5vw, 8px)',
                  textAlign: 'center',
                  border: `1px solid ${result.type === 'profit' ? '#c3e6cb' : '#f5c6cb'}`,
                  minHeight: '60px',
                  display: 'flex',
                  flexDirection: 'column',
                  justifyContent: 'center'
                }}>
                  <div style={{ 
                    fontWeight: 'bold',
                    fontSize: 'clamp(13px, 2.8vw, 15px)',
                    marginBottom: '4px'
                  }}>{result.bettor}</div>
                  <div style={{ 
                    fontSize: 'clamp(14px, 3.2vw, 16px)', 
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
          <h3 style={{ 
            color: '#555', 
            marginBottom: 'clamp(12px, 3vw, 18px)',
            fontSize: 'clamp(1rem, 3.5vw, 1.1rem)',
            fontWeight: '600'
          }}>Settlement Results</h3>
          
          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 200px), 1fr))',
            gap: 'clamp(12px, 3vw, 16px)'
          }}>
            {settlements.map((settlement, index) => (
              <div 
                key={index} 
                onClick={() => handleSettlementClick(settlement.bettor)}
                style={{
                  backgroundColor: 'white',
                  border: '1px solid #dee2e6',
                  borderRadius: 'clamp(8px, 2vw, 12px)',
                  padding: 'clamp(14px, 3.5vw, 18px)',
                  textAlign: 'center',
                  minHeight: '80px',
                  display: 'flex',
                  flexDirection: 'column',
                  justifyContent: 'center',
                  cursor: 'pointer',
                  transition: 'all 0.2s ease',
                  position: 'relative'
                }}
                onMouseEnter={(e) => {
                  e.target.style.transform = 'translateY(-2px)';
                }}
                onMouseLeave={(e) => {
                  e.target.style.transform = 'translateY(0)';
                }}
              >
                <div style={{ 
                  fontWeight: 'bold',
                  fontSize: 'clamp(14px, 3.2vw, 16px)',
                  marginBottom: 'clamp(6px, 1.5vw, 8px)',
                  color: '#333'
                }}>{settlement.bettor}</div>
                <div style={{ 
                  fontSize: 'clamp(16px, 3.8vw, 18px)', 
                  fontWeight: 'bold',
                  color: '#28a745',
                  marginBottom: 'clamp(6px, 1.5vw, 8px)'
                }}>
                  ${settlement.totalOwed.toFixed(2)}
                </div>
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '8px' }}>
                  <span style={{
                    padding: 'clamp(4px, 1vw, 6px) clamp(8px, 2vw, 12px)',
                    borderRadius: 'clamp(10px, 2.5vw, 15px)',
                    fontSize: 'clamp(10px, 2vw, 12px)',
                    fontWeight: 'bold',
                    backgroundColor: '#28a745',
                    color: 'white'
                  }}>
                    {settlement.status}
                  </span>
                  <span style={{
                    fontSize: 'clamp(12px, 2.5vw, 14px)',
                    color: '#007bff',
                    fontWeight: 'bold'
                  }}>
                    👆 Tap for details
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Transaction Details Modal */}
      {showTransactionModal && selectedBettor && (
        <div style={{
          position: 'fixed',
          top: 0,
          left: 0,
          right: 0,
          bottom: 0,
          backgroundColor: 'rgba(0, 0, 0, 0.5)',
          zIndex: 1000,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          padding: 'clamp(16px, 4vw, 24px)'
        }}>
          <div style={{
            backgroundColor: 'white',
            borderRadius: 'clamp(12px, 3vw, 16px)',
            padding: 'clamp(20px, 5vw, 24px)',
            maxWidth: '90vw',
            maxHeight: '80vh',
            overflowY: 'auto',
            boxShadow: '0 8px 32px rgba(0,0,0,0.3)',
            position: 'relative'
          }}>
            {/* Modal Header */}
            <div style={{
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
              marginBottom: 'clamp(16px, 4vw, 20px)',
              paddingBottom: 'clamp(12px, 3vw, 16px)',
              borderBottom: '2px solid #eee'
            }}>
              <h3 style={{
                margin: 0,
                fontSize: 'clamp(1.1rem, 4vw, 1.3rem)',
                fontWeight: 'bold',
                color: '#333'
              }}>
                {selectedBettor} - Transaction Details
              </h3>
              <button
                onClick={closeModal}
                style={{
                  backgroundColor: 'transparent',
                  border: 'none',
                  fontSize: 'clamp(20px, 5vw, 24px)',
                  cursor: 'pointer',
                  color: '#666',
                  minHeight: '44px',
                  minWidth: '44px',
                  borderRadius: '50%',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center'
                }}
              >
                ✕
              </button>
            </div>

            {/* Summary */}
            <div style={{
              backgroundColor: '#f8f9fa',
              padding: 'clamp(12px, 3vw, 16px)',
              borderRadius: 'clamp(6px, 1.5vw, 8px)',
              marginBottom: 'clamp(16px, 4vw, 20px)',
              textAlign: 'center'
            }}>
              <div style={{
                fontSize: 'clamp(14px, 3.5vw, 16px)',
                fontWeight: 'bold',
                color: '#666',
                marginBottom: '4px'
              }}>Total Settlement</div>
              <div style={{
                fontSize: 'clamp(18px, 4.5vw, 22px)',
                fontWeight: 'bold',
                color: '#28a745'
              }}>
                ${settlements.find(s => s.bettor === selectedBettor)?.totalOwed.toFixed(2)}
              </div>
            </div>

            {/* Transaction List */}
            <div style={{
              display: 'flex',
              flexDirection: 'column',
              gap: 'clamp(8px, 2vw, 12px)'
            }}>
              {transactionDetails[selectedBettor]?.map((transaction, index) => (
                <div key={index} style={{
                  backgroundColor: transaction.amount > 0 ? '#d4edda' : '#f8d7da',
                  border: `1px solid ${transaction.amount > 0 ? '#c3e6cb' : '#f5c6cb'}`,
                  borderRadius: 'clamp(6px, 1.5vw, 8px)',
                  padding: 'clamp(12px, 3vw, 16px)'
                }}>
                  <div style={{
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'flex-start',
                    marginBottom: 'clamp(6px, 1.5vw, 8px)',
                    flexWrap: 'wrap',
                    gap: '8px'
                  }}>
                    <div style={{
                      fontSize: 'clamp(11px, 2.5vw, 13px)',
                      fontWeight: 'bold',
                      color: '#666'
                    }}>
                      Match #{transaction.matchId} vs {transaction.opponent}
                    </div>
                    <div style={{
                      fontSize: 'clamp(14px, 3.5vw, 16px)',
                      fontWeight: 'bold',
                      color: transaction.amount > 0 ? '#28a745' : '#dc3545'
                    }}>
                      {transaction.amount > 0 ? '+' : ''}${transaction.amount.toFixed(2)}
                      {transaction.note && (
                        <span style={{
                          fontSize: 'clamp(10px, 2vw, 12px)',
                          marginLeft: '4px',
                          fontStyle: 'italic'
                        }}>
                          ({transaction.note})
                        </span>
                      )}
                    </div>
                  </div>
                  <div style={{
                    fontSize: 'clamp(12px, 2.8vw, 14px)',
                    color: '#555',
                    lineHeight: '1.3'
                  }}>
                    {transaction.description}
                  </div>
                </div>
              )) || [
                <div key="no-data" style={{
                  textAlign: 'center',
                  padding: 'clamp(16px, 4vw, 20px)',
                  color: '#666',
                  fontStyle: 'italic'
                }}>
                  No transaction details available
                </div>
              ]}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default BettingBoard;