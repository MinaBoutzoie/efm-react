
import { describe, it, expect } from "vitest"

import DemanedReducer, {
  add_demaned,
  supp_demaned,
  refuse_demanend,
  Accept_demanend,
  initialState
} from "./DemanedSlice"

describe("DemanedSlice Tests", () => {

  it("Test add_demaned", () => {

    const newDemande = {
      id: 8,
      nomCandidat: "Ali",
      formation: "Developpement Digital",
      secteur: "Informatique",
      duree: 2,
      statut: "En attente"
    }

    const state = DemanedReducer(
      initialState,
      add_demaned(newDemande)
    )

    expect(state.demaned).toHaveLength(8)
    expect(state.demaned[7]).toEqual(newDemande)

  })

  it("Test supp_demaned", () => {

    const state = DemanedReducer(
      initialState,
      supp_demaned(1)
    )

    expect(state.demaned).toHaveLength(6)

    expect(
      state.demaned.find(x => x.id === 1)
    ).toBeUndefined()

  })

  it("Test refuse_demanend", () => {

    const state = DemanedReducer(
      initialState,
      refuse_demanend({ id: 1 })
    )

    const demande = state.demaned.find(x => x.id === 1)

    expect(demande.statut).toBe("Refusée")

  })

  it("Test Accept_demanend", () => {

    const state = DemanedReducer(
      initialState,
      Accept_demanend({ id: 1 })
    )

    const demande = state.demaned.find(x => x.id === 1)

    expect(demande.statut).toBe("Acceptée")

  })

})
