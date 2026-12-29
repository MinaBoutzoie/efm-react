
import { createSlice } from "@reduxjs/toolkit"

export const initialState = {
  demaned: [
    {
      id: 1,
      nomCandidat: "Ahmed Benali",
      formation: "Developpement Digital",
      secteur: "Informatique",
      duree: 2,
      statut: "En attente"
    },
    {
      id: 2,
      nomCandidat: "Youssef Amrani",
      formation: "Developpement Informatique",
      secteur: "Informatique",
      duree: 2,
      statut: "Acceptée"
    },
    {
      id: 3,
      nomCandidat: "Sara Alaoui",
      formation: "Gestion des Entreprises",
      secteur: "Commerce",
      duree: 2,
      statut: "Refusée"
    },
    {
      id: 4,
      nomCandidat: "Omar Haddad",
      formation: "Electricite Industrielle",
      secteur: "Industrie",
      duree: 2,
      statut: "En attente"
    },
    {
      id: 5,
      nomCandidat: "Salma Idrissi",
      formation: "Reseaux Informatiques",
      secteur: "Informatique",
      duree: 2,
      statut: "Acceptée"
    },
    {
      id: 6,
      nomCandidat: "Hamza Tazi",
      formation: "Maintenance Automobile",
      secteur: "Automobile",
      duree: 2,
      statut: "Refusée"
    },
    {
      id: 7,
      nomCandidat: "Imane Berrada",
      formation: "Comptabilite",
      secteur: "Gestion",
      duree: 2,
      statut: "En attente"
    }
  ]
}

const DemanedSlice = createSlice({
  name: "Demaned",
  initialState,

  reducers: {

    add_demaned: (state, action) => {
      state.demaned.push(action.payload)
    },

    supp_demaned: (state, action) => {
      state.demaned = state.demaned.filter(
        x => x.id !== action.payload
      )
    },

    refuse_demanend: (state, action) => {
      const demande = state.demaned.find(
        x => x.id === action.payload.id
      )

      if (demande) {
        demande.statut = "Refusée"
      }
    },

    Accept_demanend: (state, action) => {
      const demande = state.demaned.find(
        x => x.id === action.payload.id
      )

      if (demande) {
        demande.statut = "Acceptée"
      }
    }

  }
})

export const {
  add_demaned,
  supp_demaned,
  refuse_demanend,
  Accept_demanend
} = DemanedSlice.actions

export default DemanedSlice.reducer
