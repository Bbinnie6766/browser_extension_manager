import '../stylesheets/User.css'

export const User = ({ nombre, description, imagen}) => {
  return (
    <>
    <div className="card">
  <div className="card-header">
    <div className="icon-wrapper">
      <img src={imagen} alt="DevLens Logo" />
    </div>
    <div className="card-text">
      <h2>{nombre}</h2>
      <p>{description}</p>
    </div>
  </div>

  <div className="card-footer">
    <button className="btn-remove" onClick="handleRemove()">Remove</button>
    <label className="toggle">
      <input type="checkbox" checked id="toggleSwitch" onChange="handleToggle(this)"/>
      <span className="slider"></span>
    </label>
  </div>
</div>
    </>
  )
}
