
import { configureStore } from "@reduxjs/toolkit"
import DemanedSlice from "./DemanedSlice"

const store = configureStore({
  reducer: {
    Demane: DemanedSlice
  }
})

export default store
