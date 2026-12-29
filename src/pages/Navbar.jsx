
import { Link } from "react-router-dom"

const Navbar = () => {
  return (
    <ul className="nav bg-info">

      <li className="nav-item">
        <Link className="nav-link text-white" to="/">
          Programme CAN
        </Link>
      </li>

      <li className="nav-item">
        <Link className="nav-link text-white" to="/ListDemaned">
          Liste des demandes
        </Link>
      </li>

      <li className="nav-item">
        <Link className="nav-link text-white" to="/Ajouter">
          Ajouter une demande
        </Link>
      </li>

    </ul>
  )
}

export default Navbar

