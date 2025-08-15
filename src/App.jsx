import RaceDescription from './components/RaceDescription'
import HistoricalData from './components/HistoricalData'
import BettingBoard from './components/BettingBoard'

function App() {
  return (
    <div style={{
      minHeight: '100vh',
      backgroundColor: '#f8f9fa',
      padding: 'clamp(8px, 2vw, 16px)',
      boxSizing: 'border-box'
    }}>
      <header style={{
        textAlign: 'center',
        marginBottom: 'clamp(16px, 4vw, 24px)',
        padding: 'clamp(16px, 4vw, 24px)',
        backgroundColor: 'white',
        borderRadius: 'clamp(8px, 2vw, 12px)',
        boxShadow: '0 2px 8px rgba(0,0,0,0.1)',
        margin: '0 auto clamp(16px, 4vw, 24px) auto',
        maxWidth: '100%',
        boxSizing: 'border-box'
      }}>
        <h1 style={{
          margin: 0,
          fontSize: 'clamp(1.75rem, 6vw, 2.5rem)',
          fontWeight: 'bold',
          color: '#333',
          lineHeight: '1.2'
        }}>RagBook</h1>
        <p style={{
          margin: 'clamp(8px, 2vw, 12px) 0 0 0',
          fontSize: 'clamp(14px, 3vw, 16px)',
          color: '#666',
          fontWeight: '500'
        }}>5K Race Betting Platform</p>
      </header>
      
      <main style={{
        maxWidth: '100%',
        margin: '0 auto',
        display: 'flex',
        flexDirection: 'column',
        gap: 'clamp(16px, 4vw, 24px)'
      }}>
        <RaceDescription />
        <HistoricalData />
        <BettingBoard />
      </main>
      
      <footer style={{
        textAlign: 'center',
        padding: 'clamp(16px, 4vw, 24px)',
        marginTop: 'clamp(24px, 6vw, 32px)',
        fontSize: 'clamp(12px, 2.5vw, 14px)',
        color: '#666'
      }}>
        RagBook © 2025 - Built for the Rag Race community
      </footer>
    </div>
  )
}

export default App