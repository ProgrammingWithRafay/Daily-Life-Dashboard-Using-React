function Card(props: { title: string; description: string; status: string }) {
  return (
    <div className="card">
      <h3>{props.title}</h3>
      <p>{props.description}</p>
      <span className={props.status === 'Completed' ? 'badgeDone' : 'badgePending'}>
        {props.status}
      </span>
    </div>
  )
}

export default Card