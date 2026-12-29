
import { useState } from "react"
import { useDispatch } from "react-redux"
import { add_demaned } from "../compents/DemanedSlice"

const initialForm = {
  nomCandidat: "",
  secteur: "",
  formation: "",
  duree: "",
  statut: ""
}

const AddDemaned = () => {
  const [form, setForm] = useState(initialForm)

  const dispatch = useDispatch()

  const fulldata = (e) => {
    const { name, value } = e.target

    setForm({
      ...form,
      [name]: value
    })
  }

  const handlesubmit = (e) => {
    e.preventDefault()

    const newDemande = {
      ...form,
      id: Date.now(),
      duree: Number(form.duree)
    }

    dispatch(add_demaned(newDemande))

    setForm(initialForm)
  }

  return (
    <div className="container mt-4">

      <h2 className="text-center mb-4">
        Ajouter une demande
      </h2>

      <form onSubmit={handlesubmit}>

        <label htmlFor="nomCandidat">
          nomCandidat:
        </label>

        <input
          type="text"
          id="nomCandidat"
          className="form-control mb-3"
          name="nomCandidat"
          value={form.nomCandidat}
          onChange={fulldata}
          required
        />

        <label htmlFor="secteur">
          secteur:
        </label>

        <select
          id="secteur"
          className="form-select mb-3"
          name="secteur"
          value={form.secteur}
          onChange={fulldata}
          required
        >
          <option value="">Choisir un secteur</option>
          <option value="Informatique">Informatique</option>
          <option value="Réseaux">Réseaux</option>
          <option value="Management">Management</option>
          <option value="Industrie">Industrie</option>
          <option value="Mécanique">Mécanique</option>
          <option value="Finance">Finance</option>
          <option value="Design">Design</option>
          <option value="Technologie">Technologie</option>
        </select>

        <label htmlFor="formation">
          formation:
        </label>

        <select
          id="formation"
          className="form-select mb-3"
          name="formation"
          value={form.formation}
          onChange={fulldata}
          required
        >
          <option value="">Choisir une formation</option>
          <option value="Développement Digital">
            Développement Digital
          </option>
          <option value="Infrastructure Digitale">
            Infrastructure Digitale
          </option>
          <option value="Gestion des Entreprises">
            Gestion des Entreprises
          </option>
          <option value="Électricité Industrielle">
            Électricité Industrielle
          </option>
          <option value="Maintenance Automobile">
            Maintenance Automobile
          </option>
          <option value="Comptabilité et Gestion">
            Comptabilité et Gestion
          </option>
          <option value="Infographie">
            Infographie
          </option>
          <option value="Développement Web Full Stack">
            Développement Web Full Stack
          </option>
        </select>

        <label htmlFor="duree">
          duree:
        </label>

        <input
          type="number"
          id="duree"
          name="duree"
          className="form-control mb-3"
          value={form.duree}
          onChange={fulldata}
          min="1"
          required
        />

        <p className="mb-2">
          statut:
        </p>

        <div className="d-flex gap-4 mb-3">

          <div>
            <input
              id="acceptee"
              type="radio"
              name="statut"
              value="Acceptée"
              checked={form.statut === "Acceptée"}
              onChange={fulldata}
              required
            />
            <label htmlFor="acceptee">
              Acceptée
            </label>
          </div>

          <div>
            <input
              id="refusee"
              type="radio"
              name="statut"
              value="Refusée"
              checked={form.statut === "Refusée"}
              onChange={fulldata}
            />
            <label htmlFor="refusee">
              Refusée
            </label>
          </div>

          <div>
            <input
              id="attente"
              type="radio"
              name="statut"
              value="En attente"
              checked={form.statut === "En attente"}
              onChange={fulldata}
            />
            <label htmlFor="attente">
              En attente
            </label>
          </div>

        </div>

        <button
          type="submit"
          className="btn btn-primary"
        >
          Ajouter
        </button>

      </form>

    </div>
  )
}

export default AddDemaned
