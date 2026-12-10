import { useState } from 'react'

export default function Checkout({ quantidade, onConcluir }) {
  const [nome, setNome] = useState('')
  const [erro, setErro] = useState(false)
  const [confirmacao, setConfirmacao] = useState('')

  function enviar(event) {
    event.preventDefault()
    const nomeLimpo = nome.trim()
    setErro(!nomeLimpo)
    if (!nomeLimpo || !quantidade) return

    setConfirmacao(`Pedido de ${nomeLimpo} concluído.`)
    setNome('')
    onConcluir()
  }

  return (
    <form noValidate onSubmit={enviar} className="mt-5 space-y-3 border-t border-slate-200 pt-5">
      <label htmlFor="nome" className="block font-medium">Nome para o pedido</label>
      <input id="nome" name="nome" autoComplete="name" required value={nome}
        aria-invalid={erro} aria-describedby={erro ? 'erro-nome' : undefined}
        onChange={(event) => { setNome(event.target.value); setErro(false); setConfirmacao('') }}
        className={`w-full rounded-lg border p-2 ${erro ? 'border-red-600' : 'border-slate-300'}`} />
      {erro && <p id="erro-nome" role="alert" className="text-sm text-red-700">Informe seu nome para continuar.</p>}
      <button disabled={!quantidade} className="w-full rounded-lg bg-indigo-700 px-4 py-2 font-semibold text-white disabled:bg-slate-400">Concluir pedido</button>
      <p role="status" className="text-emerald-800">{!quantidade && confirmacao}</p>
    </form>
  )
}
