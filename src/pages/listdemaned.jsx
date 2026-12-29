
import { useSelector, useDispatch } from "react-redux"

import {
  supp_demaned,
  refuse_demanend,
  Accept_demanend
} from "../compents/DemanedSlice"

const ListDemaned = () => {

  const ListD = useSelector(
    state => state.Demane.demaned
  )

  const dispatch = useDispatch()

  return (
    <div className="container mt-4">

      <h2 className="text-center mb-4">
        Liste des demandes
      </h2>

      <table className="table table-striped table-bordered text-center">

        <thead className="table-dark">
          <tr>
            <th>nomCandidat</th>
            <th>formation</th>
            <th>secteur</th>
            <th>duree</th>
            <th>statut</th>
            <th>action</th>
          </tr>
        </thead>

        <tbody>

          {ListD.map(x => (

            <tr key={x.id}>

              <td>{x.nomCandidat}</td>

              <td>{x.formation}</td>

              <td>{x.secteur}</td>

              <td>{x.duree}</td>

              <td>
                <span className={`badge ${
                  x.statut === "Acceptée"
                    ? "bg-success"
                    : x.statut === "Refusée"
                    ? "bg-danger"
                    : "bg-warning text-dark"
                }`}>
                  {x.statut}
                </span>
              </td>

              <td>

                {x.statut === "En attente" && (
                  <>
                    <button
                      className="btn btn-success btn-sm me-2 mb-1"
                      onClick={() => dispatch(Accept_demanend(x))}
                    >
                      Acceptée
                    </button>

                    <button
                      className="btn btn-warning btn-sm me-2 mb-1"
                      onClick={() => dispatch(refuse_demanend(x))}
                    >
                      Refusée
                    </button>
                  </>
                )}

                <button
                  className="btn btn-danger btn-sm mb-1"
                  onClick={() => dispatch(supp_demaned(x.id))}
                >
                  Supprimer
                </button>

              </td>

            </tr>

          ))}

          {ListD.length === 0 && (
            <tr>
              <td colSpan="6">
                Aucune demande disponible
              </td>
            </tr>
          )}

        </tbody>

      </table>

    </div>
  )
}

export default ListDemaned
