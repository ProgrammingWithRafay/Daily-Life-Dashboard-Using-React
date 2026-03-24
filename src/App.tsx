import Navbar from './components/Navbar'
import RoutineCards from './components/RoutineCards'
import TaskManager from './components/TaskManager'
import HabitTracker from './components/HabitTracker'
import './App.css'

function App() {
  return (
    <div className="app-bg">
      <Navbar />

      <div className="main-content">
        <RoutineCards />

        <div className="bottom-section">
          <TaskManager />
          <HabitTracker />
        </div>
      </div>
    </div>
  )
}

export default App