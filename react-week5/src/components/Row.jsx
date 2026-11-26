import Tile from './Tile'

function Row({ guess = '', evaluation, isCurrent = false }) {
  return (
    <div className="row">
      {Array.from({ length: 5 }, (_, index) => (
        <Tile
          key={index}
          letter={guess[index] || ''}
          status={evaluation?.[index] || ''}
          active={isCurrent && Boolean(guess[index])}
        />
      ))}
    </div>
  )
}

export default Row
