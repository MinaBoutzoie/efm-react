
import { useState, useEffect } from "react"

const ProgrammeCan = () => {

  const [matches, setMatches] = useState([])
  const [searchM, setSearchM] = useState("")

  useEffect(() => {
    fetch("http://localhost:3000/matches")
      .then(res => res.json())
      .then(data => setMatches(data))
      .catch(error => console.log(error))
  }, [])

  const matR = matches.filter(x =>
    x.equipe1.toLowerCase().includes(searchM.toLowerCase()) ||
    x.equipe2.toLowerCase().includes(searchM.toLowerCase())
  )

  return (
    <div className="d-flex flex-column gap-4">

      <h2>Programme des matchs – CAN Maroc 2025</h2>

      <div className="d-flex justify-content-center">
        <label htmlFor="recherche" className="me-2">
          Rechercher le programme d'une équipe (ex : Maroc)
        </label>
        <input
          id="recherche"
          type="search"
          className="form-control w-50"
          placeholder="Rechercher une équipe..."
          value={searchM}
          onChange={(e) => setSearchM(e.target.value)}
        />
      </div>

      <div className="d-flex flex-column gap-3">

        {matR.map(m => (

          <div className="card" key={m.id}>

            <div className="card-body">

              <h4 className="card-title">
                {m.equipe1} vs {m.equipe2}
              </h4>

              <p className="card-text">
                {m.date} à {m.heure}
              </p>

              <p className="card-text">
                {m.stade} - {m.ville}
              </p>

            </div>

          </div>

        ))}

      </div>

    </div>
  )
}

export default ProgrammeCan
