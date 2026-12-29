import { describe, it, expect, vi, afterEach } from "vitest"
import { render, screen, fireEvent, cleanup } from "@testing-library/react"

import ProgrammeCan from "./programmecan"

const matchs = [
  { id: 1, equipe1: "Maroc", equipe2: "Comores" },
  { id: 2, equipe1: "Algerie", equipe2: "Tunisie" }
]

afterEach(() => {
  cleanup()
  vi.unstubAllGlobals()
})

describe("ProgrammeCan", () => {

  it("affiche les matchs et filtre par équipe", async () => {
    vi.stubGlobal("fetch", vi.fn().mockResolvedValue({
      json: () => Promise.resolve(matchs)
    }))

    render(<ProgrammeCan />)
    expect(await screen.findByText("Algerie vs Tunisie")).toBeDefined()

    fireEvent.change(
      screen.getByRole("searchbox"),
      { target: { value: "maroc" } }
    )

    expect(screen.getByText("Maroc vs Comores")).toBeDefined()
    expect(screen.queryByText("Algerie vs Tunisie")).toBeNull()
  })

})
