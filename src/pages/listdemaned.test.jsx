import { describe, it, expect, afterEach } from "vitest"
import { render, screen, fireEvent, cleanup } from "@testing-library/react"
import { Provider } from "react-redux"
import { configureStore } from "@reduxjs/toolkit"

import ListDemaned from "./listdemaned"
import DemanedReducer from "../compents/DemanedSlice"

const afficher = () => {
  const store = configureStore({ reducer: { Demane: DemanedReducer } })

  render(
    <Provider store={store}>
      <ListDemaned />
    </Provider>
  )

  return () => store.getState().Demane.demaned
}

afterEach(cleanup)

describe("ListDemaned", () => {

  it("accepte et refuse une demande", () => {
    const demandes = afficher()

    fireEvent.click(screen.getAllByText("Accepter")[0])
    expect(demandes()[0].statut).toBe("Acceptée")

    fireEvent.click(screen.getAllByText("Refuser")[0])
    expect(demandes()[0].statut).toBe("Refusée")
  })

  it("supprime seulement les demandes en attente", () => {
    const demandes = afficher()

    expect(screen.getAllByText("Supprimer")).toHaveLength(3)
    fireEvent.click(screen.getAllByText("Supprimer")[0])
    expect(demandes()).toHaveLength(6)
  })

})
