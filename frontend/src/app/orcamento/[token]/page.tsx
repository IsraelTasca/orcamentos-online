import type { Metadata } from "next"
import OrcamentoPublicoClient from "./orcamentopublicoclient"

const API_URL =
  process.env.NEXT_PUBLIC_API_URL || "http://127.0.0.1:8000"

type DadosMeta = {
  numero?: number
  empresa?: { nome?: string; logo_url?: string | null }
}

async function buscarOrcamento(token: string): Promise<DadosMeta | null> {
  try {
    const resposta = await fetch(
      `${API_URL}/orcamentos/publico/${encodeURIComponent(token)}`,
      { cache: "no-store" }
    )
    if (!resposta.ok) return null
    return await resposta.json()
  } catch {
    return null
  }
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ token: string }>
}): Promise<Metadata> {
  const { token } = await params
  const dados = await buscarOrcamento(token)
  const nomeEmpresa = dados?.empresa?.nome || "Orçamento"
  const numero = dados?.numero ? String(dados.numero).padStart(6, "0") : ""
  const titulo = numero ? `Orçamento nº ${numero} - ${nomeEmpresa}` : nomeEmpresa
  const descricao = `Confira o orçamento enviado por ${nomeEmpresa}.`
  const logo = dados?.empresa?.logo_url || undefined

  return {
    title: titulo,
    description: descricao,
    openGraph: {
      title: titulo,
      description: descricao,
      type: "website",
      images: logo ? [{ url: logo }] : [],
    },
    twitter: {
      card: logo ? "summary_large_image" : "summary",
      title: titulo,
      description: descricao,
      images: logo ? [logo] : [],
    },
  }
}

export default async function OrcamentoPublicoPage({
  params,
}: {
  params: Promise<{ token: string }>
}) {
  const { token } = await params
  return <OrcamentoPublicoClient token={token} />
}