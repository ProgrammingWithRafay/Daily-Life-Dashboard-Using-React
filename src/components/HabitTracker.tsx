import { useState } from 'react'

function HabitTracker() {

  const [habitList, setHabitList] = useState([
    { name: 'Drink Water', done: false },
    { name: 'Exercise', done: false },
    { name: 'Read Quran', done: false },
    { name: 'No Mobile at Night', done: false },
    { name: 'Sleep Early', done: false },
  ])

  function markHabit(i: number) {
    const updated = [...habitList]
    updated[i].done = !updated[i].done
    setHabitList(updated)
  }

  return (
    <div>
      <h2>Habit Tracker</h2>

      {habitList.map((habit, i) => (
        <div key={i} className={habit.done ? 'habitBox done' : 'habitBox'}>
          <span className="habitName">{habit.name}</span>
          <button onClick={() => markHabit(i)} className="myBtn">
            {habit.done ? 'Done ✓' : 'Mark Done'}
          </button>
        </div>
      ))}
    </div>
  )
}

export default HabitTracker