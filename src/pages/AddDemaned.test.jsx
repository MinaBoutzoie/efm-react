
import { describe, it, expect } from "vitest"
import { render, screen, fireEvent } from "@testing-library/react"
import { Provider } from "react-redux"
import { configureStore } from "@reduxjs/toolkit"

import AddDemaned from "./ajouterdemened"
import DemanedReducer from "../compents/DemanedSlice"

describe("Test Add Demande", () => {

  it("Ajouter une demande", () => {

    const store = configureStore({
      reducer: {
        Demane: DemanedReducer
      }
    })

    render(
      <Provider store={store}>
        <AddDemaned />
      </Provider>
    )

    fireEvent.change(
      screen.getByLabelText("nomCandidat:"),
      { target: { value: "Ali" } }
    )

    fireEvent.change(
      screen.getByLabelText("secteur:"),
      { target: { value: "Informatique" } }
    )

    fireEvent.change(
      screen.getByLabelText("formation:"),
      { target: { value: "Développement Digital" } }
    )

    fireEvent.change(
      screen.getByLabelText("duree:"),
      { target: { value: "2" } }
    )

    fireEvent.click(
      screen.getByLabelText("En attente")
    )

    fireEvent.click(
      screen.getByText("Ajouter")
    )

    const demandes = store.getState().Demane.demaned

    expect(demandes).toHaveLength(8)
    expect(demandes[7].nomCandidat).toBe("Ali")

  })

})
