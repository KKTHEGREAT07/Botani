import { useEffect, useState } from "react"

const BACKEND_URL = import.meta.env.VITE_BACKEND_URL || "http://localhost:7000"

type SupportedPlantsResponse = {
  plants: string[]
}

export default function SupportedPlants() {
  const [plants, setPlants] = useState<string[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    const loadPlants = async () => {
      try {
        const res = await fetch(`${BACKEND_URL}/supported-plants`)
        if (!res.ok) {
          throw new Error(`Failed to load supported plants (${res.status})`)
        }
        const data: SupportedPlantsResponse = await res.json()
        setPlants(data.plants || [])
      } catch (err) {
        setError(err instanceof Error ? err.message : "Unknown error")
      } finally {
        setLoading(false)
      }
    }

    loadPlants()
  }, [])

  return (
    <div className="supported-page">
      <h1>Supported Plants</h1>
      {loading && <p>Loading supported plants...</p>}
      {error && <p className="error">{error}</p>}
      {!loading && !error && (
        <div className="supported-list">
          {plants.length > 0 ? (
            plants.map((plant) => (
              <div key={plant} className="plant-card">
                {plant}
              </div>
            ))
          ) : (
            <p>No supported plants found.</p>
          )}
        </div>
      )}
    </div>
  )
}
