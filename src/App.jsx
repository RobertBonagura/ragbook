import RaceDescription from './components/RaceDescription'
import HistoricalData from './components/HistoricalData'
import BettingBoard from './components/BettingBoard'

function App() {
  return (
    <div className="App">
      <h1>RagBook - 5K Race Betting</h1>
      <RaceDescription />
      <HistoricalData />
      <BettingBoard />
    </div>
  )
}

export default App