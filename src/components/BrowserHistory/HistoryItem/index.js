import './index.css'
const HistoryItem = props => {
  const {itemdetails, onDelete} = props
  const {timeAccessed, logoUrl, title, domainUrl} = itemdetails

  return (
    <li className="list">
      <p>{timeAccessed}</p>
      <img src={logoUrl} className="url" alt="domain logo" /> <p>{title}</p>
      <p>{domainUrl}</p>
      <button type="button"
        data-testid="delete"
        onClick={onDelete}>
        <img src="https://assets.ccbp.in/frontend/react-js/delete-img.png"
        alt="delete"
        className="image"
      /></button>
    </li>
  )
}

export default HistoryItem
