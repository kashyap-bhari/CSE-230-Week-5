function Tile({ letter = '', status = '', active = false }) {
  return (
    <div className={`tile ${status} ${active ? 'active' : ''}`} aria-label={letter || 'Empty tile'}>
      {letter}
    </div>
  )
}

export default Tile
