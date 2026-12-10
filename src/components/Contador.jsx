import { useState } from 'react'

export default function Contador() {
  const [cliques, setCliques] = useState(0)

  return (
    <section className="mb-6 flex flex-wrap items-center gap-3 rounded-xl bg-indigo-100 p-4">
      <h2 className="font-semibold">Contador</h2>
      <output aria-live="polite">{cliques}</output>
      <button className="rounded bg-white px-3 py-1 font-medium" onClick={() => setCliques((valor) => valor + 1)}>Incrementar</button>
    </section>
  )
}
