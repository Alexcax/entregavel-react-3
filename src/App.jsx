import { useState } from 'react'
import Checkout from './components/Checkout'
import Contador from './components/Contador'

const produtos = [
  { id: 'caderno', nome: 'Caderno pontilhado', preco: 3250 },
  { id: 'caneta', nome: 'Caneta gel', preco: 890 },
  { id: 'estojo', nome: 'Estojo de lona', preco: 2490 },
]
const moeda = new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL' })
const formatar = (centavos) => moeda.format(centavos / 100)

export default function App() {
  const [carrinho, setCarrinho] = useState([])
  const [ultimoAdicionado, setUltimoAdicionado] = useState(null)
  const total = carrinho.reduce((soma, produto) => soma + produto.preco, 0)

  function adicionar(produto) {
    const item = { ...produto, chave: crypto.randomUUID() }
    setCarrinho((atual) => [...atual, item])
    setUltimoAdicionado(produto.id)
  }

  function remover(chave) {
    setCarrinho((atual) => atual.filter((item) => item.chave !== chave))
    setUltimoAdicionado(null)
  }

  return (
    <main className="mx-auto max-w-5xl px-5 py-10">
      <h1 className="mb-6 text-4xl font-bold">Papelaria Aurora</h1>
      <Contador />
      <div className="grid items-start gap-5 md:grid-cols-2">
        <section className="space-y-3">
          <h2 className="text-2xl font-semibold">Produtos</h2>
          {produtos.map((produto) => (
            <article key={produto.id} className="flex flex-wrap items-center justify-between gap-3 rounded-xl bg-white p-4">
              <div><h3 className="font-semibold">{produto.nome}</h3><p>{formatar(produto.preco)}</p></div>
              <button onClick={() => adicionar(produto)} className={`rounded-lg px-3 py-2 text-white ${ultimoAdicionado === produto.id ? 'bg-emerald-700' : 'bg-indigo-700'}`}>
                {ultimoAdicionado === produto.id ? 'Adicionado ✓' : 'Adicionar'}
              </button>
            </article>
          ))}
        </section>
        <section className="rounded-xl bg-white p-5">
          <h2 className="mb-3 text-2xl font-semibold">Carrinho</h2>
          {!carrinho.length && <p className="text-slate-600">Seu carrinho está vazio.</p>}
          <ul className="space-y-2">
            {carrinho.map((item) => (
              <li key={item.chave} className="flex flex-wrap justify-between gap-2">
                <span>{item.nome} · {formatar(item.preco)}</span>
                <button onClick={() => remover(item.chave)} aria-label={`Remover ${item.nome}`} className="text-rose-700 underline">Remover</button>
              </li>
            ))}
          </ul>
          <p className="mt-4 font-bold" aria-live="polite">Total: {formatar(total)}</p>
          <Checkout quantidade={carrinho.length} onConcluir={() => { setCarrinho([]); setUltimoAdicionado(null) }} />
        </section>
      </div>
    </main>
  )
}
