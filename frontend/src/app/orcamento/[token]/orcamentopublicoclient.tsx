"use client"

import { useEffect, useState } from "react"

const API_URL =
  process.env.NEXT_PUBLIC_API_URL || "http://127.0.0.1:8000"

type ItemPublico = {
  id: string
  nome: string
  descricao: string | null
  quantidade: number
  valor_unitario: number
  valor_total: number
}

type OrcamentoPublico = {
  numero: number
  created_at: string
  status: string
  validade: string | null
  subtotal: number
  desconto: number
  total: number
  observacoes: string | null
  empresa: {
    nome: string
    logo_url: string | null
  }
  cliente: {
    nome: string
  }
  itens: ItemPublico[]
}

export default function OrcamentoPublicoClient({ token }: { token: string }) {

  const [orcamento, setOrcamento] =
    useState<OrcamentoPublico | null>(null)

  const [carregando, setCarregando] = useState(true)
  const [erro, setErro] = useState("")

  useEffect(() => {
    async function carregarOrcamento() {
      try {
        setCarregando(true)
        setErro("")

        if (!token) {
          throw new Error("Link do orçamento inválido.")
        }

        const resposta = await fetch(
          `${API_URL}/orcamentos/publico/${encodeURIComponent(
            token
          )}`
        )

        if (!resposta.ok) {
          if (resposta.status === 404) {
            throw new Error(
              "Orçamento não encontrado ou link inválido."
            )
          }

          throw new Error(
            "Não foi possível carregar o orçamento."
          )
        }

        const dados = await resposta.json()
        setOrcamento(dados)
      } catch (error) {
        console.error(
          "Erro ao carregar orçamento público:",
          error
        )

        if (error instanceof Error) {
          setErro(error.message)
        } else {
          setErro(
            "Ocorreu um erro ao carregar o orçamento."
          )
        }
      } finally {
        setCarregando(false)
      }
    }

    carregarOrcamento()
  }, [token])

  function formatarMoeda(valor: number) {
    return Number(valor).toLocaleString("pt-BR", {
      style: "currency",
      currency: "BRL",
    })
  }

  function formatarData(data: string | null) {
    if (!data) {
      return "-"
    }

    const dataParte = data.split("T")[0]
    const partes = dataParte.split("-")

    if (partes.length !== 3) {
      return data
    }

    return `${partes[2]}/${partes[1]}/${partes[0]}`
  }

  if (carregando) {
    return (
      <main
        style={{
          minHeight: "100vh",
          background: "#f3f4f6",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          padding: "20px",
          fontFamily: "Arial, Helvetica, sans-serif",
        }}
      >
        <div
          style={{
            background: "#ffffff",
            width: "100%",
            maxWidth: "500px",
            borderRadius: "14px",
            padding: "40px 30px",
            textAlign: "center",
            boxShadow: "0 4px 20px rgba(0,0,0,0.08)",
          }}
        >
          <h1
            style={{
              margin: 0,
              fontSize: "24px",
            }}
          >
            Carregando orçamento...
          </h1>

          <p
            style={{
              marginTop: "10px",
              color: "#6b7280",
            }}
          >
            Aguarde enquanto carregamos os dados.
          </p>
        </div>
      </main>
    )
  }

  if (erro) {
    return (
      <main
        style={{
          minHeight: "100vh",
          background: "#f3f4f6",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          padding: "20px",
          fontFamily: "Arial, Helvetica, sans-serif",
        }}
      >
        <div
          style={{
            background: "#ffffff",
            width: "100%",
            maxWidth: "500px",
            borderRadius: "14px",
            padding: "40px 30px",
            textAlign: "center",
            boxShadow: "0 4px 20px rgba(0,0,0,0.08)",
          }}
        >
          <h1
            style={{
              margin: 0,
              fontSize: "24px",
              color: "#111827",
            }}
          >
            Orçamento não disponível
          </h1>

          <p
            style={{
              marginTop: "12px",
              color: "#6b7280",
              lineHeight: 1.6,
            }}
          >
            {erro}
          </p>
        </div>
      </main>
    )
  }

  if (!orcamento) {
    return null
  }

  const numeroOrcamento = String(
    orcamento.numero
  ).padStart(6, "0")

  return (
    <main
      style={{
        minHeight: "100vh",
        background: "#eef2f7",
        padding: "24px 14px 40px",
        fontFamily: "Arial, Helvetica, sans-serif",
        color: "#111827",
      }}
    >
      <div
        style={{
          width: "100%",
          maxWidth: "950px",
          margin: "0 auto",
          background: "#ffffff",
          borderRadius: "18px",
          overflow: "hidden",
          boxShadow: "0 12px 35px rgba(15, 23, 42, 0.10)",
          border: "1px solid #e5eaf1",
        }}
      >
        {/* CABEÇALHO */}
        <header
          style={{
            padding: "20px 32px",
            background: "linear-gradient(135deg, #ffffff 0%, #f4f7fb 100%)",
            borderBottom: "1px solid #e5eaf1",
          }}
        >
          <div
            style={{
              display: "flex",
              justifyContent: "space-between",
              alignItems: "flex-start",
              gap: "25px",
              flexWrap: "wrap",
            }}
          >
            <div
              style={{
                display: "flex",
                alignItems: "center",
                gap: "16px",
                minWidth: 0,
              }}
            >
              {orcamento.empresa.logo_url && (
                <img
                  src={orcamento.empresa.logo_url}
                  alt={`Logo ${orcamento.empresa.nome}`}
                  style={{
                    width: "120px",
                    height: "120px",
                    objectFit: "contain",
                    flexShrink: 0,
                  }}
                />
              )}

              <div style={{ minWidth: 0 }}>
                <p
                  style={{
                    margin: 0,
                    fontSize: "13px",
                    fontWeight: "bold",
                    color: "#6b7280",
                    textTransform: "uppercase",
                    letterSpacing: "1px",
                  }}
                >
                  Empresa
                </p>

                <h1
                  style={{
                    margin: "4px 0 0",
                    fontSize: "30px",
                    lineHeight: 1.2,
                    color: "#16345f",
                    fontWeight: 800,
                  }}
                >
                  {orcamento.empresa.nome}
                </h1>

                <p
                  style={{
                    margin: "4px 0 0",
                    color: "#6b7280",
                    fontSize: "14px",
                  }}
                >
                  Orçamento comercial
                </p>
              </div>
            </div>

            <div style={{ textAlign: "right" }}>
              <div
                style={{
                  fontSize: "12px",
                  fontWeight: "bold",
                  color: "#315b91",
                  letterSpacing: "1.5px",
                }}
              >
                ORÇAMENTO
              </div>

              <div
                style={{
                  marginTop: "8px",
                  fontSize: "25px",
                  fontWeight: "bold",
                  color: "#16345f",
                  background: "#e8eff8",
                  border: "1px solid #d4e1f1",
                  borderRadius: "10px",
                  padding: "10px 14px",
                }}
              >
                Nº {numeroOrcamento}
              </div>
            </div>
          </div>
        </header>

        {/* DADOS PRINCIPAIS */}
        <section
          style={{
            padding: "18px 32px",
            borderBottom: "1px solid #e5eaf1",
          }}
        >
          <div
            style={{
              display: "grid",
              gridTemplateColumns:
                "repeat(auto-fit, minmax(190px, 1fr))",
              gap: "16px",
            }}
          >
            <div
              style={{
                background: "#f9fafb",
                border: "1px solid #e5e7eb",
                borderRadius: "10px",
                padding: "12px",
              }}
            >
              <div
                style={{
                  fontSize: "12px",
                  color: "#6b7280",
                  marginBottom: "6px",
                  fontWeight: "bold",
                  textTransform: "uppercase",
                }}
              >
                Cliente
              </div>

              <div
                style={{
                  fontSize: "16px",
                  fontWeight: "bold",
                }}
              >
                {orcamento.cliente.nome}
              </div>
            </div>

            <div
              style={{
                background: "#f9fafb",
                border: "1px solid #e5e7eb",
                borderRadius: "10px",
                padding: "12px",
              }}
            >
              <div
                style={{
                  fontSize: "12px",
                  color: "#6b7280",
                  marginBottom: "6px",
                  fontWeight: "bold",
                  textTransform: "uppercase",
                }}
              >
                Data
              </div>

              <div
                style={{
                  fontSize: "16px",
                  fontWeight: "bold",
                }}
              >
                {formatarData(orcamento.created_at)}
              </div>
            </div>

            <div
              style={{
                background: "#f9fafb",
                border: "1px solid #e5e7eb",
                borderRadius: "10px",
                padding: "12px",
              }}
            >
              <div
                style={{
                  fontSize: "12px",
                  color: "#6b7280",
                  marginBottom: "6px",
                  fontWeight: "bold",
                  textTransform: "uppercase",
                }}
              >
                Validade
              </div>

              <div
                style={{
                  fontSize: "16px",
                  fontWeight: "bold",
                }}
              >
                {formatarData(orcamento.validade)}
              </div>
            </div>
          </div>
        </section>

        {/* ITENS */}
        <section style={{ padding: "22px 32px" }}>
          <h2
            style={{
              margin: "0 0 14px",
              fontSize: "20px",
            }}
          >
            Itens do orçamento
          </h2>

          {orcamento.itens.length === 0 ? (
            <div
              style={{
                padding: "20px",
                background: "#f9fafb",
                borderRadius: "10px",
                color: "#6b7280",
              }}
            >
              Nenhum item encontrado.
            </div>
          ) : (
            <div
              style={{
                overflowX: "auto",
                border: "1px solid #e5e7eb",
                borderRadius: "10px",
              }}
            >
              <table
                style={{
                  width: "100%",
                  borderCollapse: "collapse",
                  minWidth: "650px",
                }}
              >
                <thead>
                  <tr style={{ background: "#f3f6fa" }}>
                    <th
                      style={{
                        textAlign: "left",
                        padding: "10px 16px",
                        borderBottom: "1px solid #e5e7eb",
                        fontSize: "13px",
                        color: "#4b5563",
                      }}
                    >
                      Item
                    </th>

                    <th
                      style={{
                        textAlign: "center",
                        padding: "10px 16px",
                        borderBottom: "1px solid #e5e7eb",
                        fontSize: "13px",
                        color: "#4b5563",
                      }}
                    >
                      Quantidade
                    </th>

                    <th
                      style={{
                        textAlign: "right",
                        padding: "10px 16px",
                        borderBottom: "1px solid #e5e7eb",
                        fontSize: "13px",
                        color: "#4b5563",
                      }}
                    >
                      Valor unitário
                    </th>

                    <th
                      style={{
                        textAlign: "right",
                        padding: "10px 16px",
                        borderBottom: "1px solid #e5e7eb",
                        fontSize: "13px",
                        color: "#4b5563",
                      }}
                    >
                      Total
                    </th>
                  </tr>
                </thead>

                <tbody>
                  {orcamento.itens.map((item) => (
                    <tr key={item.id}>
                      <td
                        style={{
                          padding: "12px",
                          borderBottom: "1px solid #f1f1f1",
                          fontWeight: "500",
                        }}
                      >
                        {item.nome ||
                          item.descricao ||
                          "Item sem descrição"}
                      </td>

                      <td
                        style={{
                          textAlign: "center",
                          padding: "12px",
                          borderBottom: "1px solid #f1f1f1",
                        }}
                      >
                        {item.quantidade}
                      </td>

                      <td
                        style={{
                          textAlign: "right",
                          padding: "12px",
                          borderBottom: "1px solid #f1f1f1",
                        }}
                      >
                        {formatarMoeda(item.valor_unitario)}
                      </td>

                      <td
                        style={{
                          textAlign: "right",
                          padding: "12px",
                          borderBottom: "1px solid #f1f1f1",
                          fontWeight: "bold",
                        }}
                      >
                        {formatarMoeda(item.valor_total)}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </section>

        {/* RESUMO FINANCEIRO */}
        <section style={{ padding: "0 32px 24px" }}>
          <div
            style={{
              maxWidth: "400px",
              marginLeft: "auto",
              border: "1px solid #e5e7eb",
              borderRadius: "12px",
              padding: "16px",
              background: "#f8fafc",
            }}
          >
            <div
              style={{
                display: "flex",
                justifyContent: "space-between",
                marginBottom: "8px",
                color: "#4b5563",
              }}
            >
              <span>Subtotal</span>

              <strong>
                {formatarMoeda(orcamento.subtotal)}
              </strong>
            </div>

            <div
              style={{
                display: "flex",
                justifyContent: "space-between",
                paddingBottom: "10px",
                borderBottom: "1px solid #e5e7eb",
                color: "#4b5563",
              }}
            >
              <span>Desconto</span>

              <strong>
                {formatarMoeda(orcamento.desconto)}
              </strong>
            </div>

            <div
              style={{
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
                paddingTop: "12px",
              }}
            >
              <span
                style={{
                  fontSize: "18px",
                  fontWeight: "bold",
                }}
              >
                Total
              </span>

              <span
                style={{
                  fontSize: "26px",
                  fontWeight: "bold",
                  color: "#16345f",
                }}
              >
                {formatarMoeda(orcamento.total)}
              </span>
            </div>
          </div>
        </section>

        {/* OBSERVAÇÕES */}
        {orcamento.observacoes && (
          <section style={{ padding: "0 32px 24px" }}>
            <h2
              style={{
                fontSize: "18px",
                margin: "0 0 8px",
              }}
            >
              Observações
            </h2>

            <div
              style={{
                background: "#f9fafb",
                border: "1px solid #e5e7eb",
                borderRadius: "10px",
                padding: "12px",
                color: "#4b5563",
                lineHeight: 1.6,
                whiteSpace: "pre-wrap",
              }}
            >
              {orcamento.observacoes}
            </div>
          </section>
        )}

        {/* RODAPÉ */}
        <footer
          style={{
            padding: "16px 32px",
            background: "#f9fafb",
            borderTop: "1px solid #e5e7eb",
            textAlign: "center",
            color: "#9ca3af",
            fontSize: "12px",
          }}
        >
          Este orçamento foi disponibilizado
          eletronicamente.
        </footer>
      </div>
    </main>
  )
}