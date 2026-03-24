import Card from './Card'

const myRoutine = [
  { title: 'Fajr Prayer', description: 'wake up for fajr', status: 'Completed' },
  { title: 'Breakfast', description: 'eat something before uni', status: 'Pending' },
  { title: 'University', description: 'attend classes', status: 'Pending' },
  { title: 'Self Study', description: 'study web dev stuff', status: 'Pending' },
  { title: 'Dinner', description: 'eat with family', status: 'Completed' },
]

function RoutineCards() {
  return (
    <div>
      <h2>Daily Routine</h2>
      <div className="cards-wrapper">
        {myRoutine.map((item, index) => (
          <Card
            key={index}
            title={item.title}
            description={item.description}
            status={item.status}
          />
        ))}
      </div>
    </div>
  )
}

export default RoutineCards