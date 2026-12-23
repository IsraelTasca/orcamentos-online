'use client';

import { useCallback, useEffect, useRef, useState } from "react";
import { supabase } from '../../../lib/supabase'

type AdminResumo = {
  periodo_dias: number;
  total_empresas: number;
  novos_cadastros: number;
  empresas_por_plano: Record<string, number>;
  assinaturas: {
    ativas: number;
    pendentes: number;
    pausadas: number;
    canceladas: number;
  };
  receita_mensal: number;
  ultimos_cadastros: {
    empresa: string;
    responsavel: string;
    email: string;
    plano: string;
    data_cadastro: string | null;
  }[];
};

const indicadores = [
  {
    titulo: "Total de empresas",
    descricao: "Empresas cadastradas",
    icone: "🏢",
    campo: "total_empresas",
  },
  {
    titulo: "Novos cadastros",
    descricao: "Cadastros no período",
    icone: "👥",
    campo: "novos_cadastros",
  },
  {
    titulo: "Assinaturas ativas",
    descricao: "Planos pagos ativos",
    icone: "✓",
    campo: "assinaturas_ativas",
  },
  {
    titulo: "Receita mensal",
    descricao: "Receita recorrente",
    icone: "💰",
    campo: "receita_mensal",
  },
] as const;

const planos = [
  { nome: "Free", descricao: "Plano gratuito" },
  { nome: "Plus", descricao: "Plano intermediário" },
  { nome: "Pro", descricao: "Plano profissional" },
];

const statusAssinaturas = [
  { nome: "Ativas", campo: "ativas", cor: "#15803d" },
  { nome: "Pendentes", campo: "pendentes", cor: "#b45309" },
  { nome: "Canceladas", campo: "canceladas", cor: "#dc2626" },
  { nome: "Pausadas", campo: "pausadas", cor: "#64748b" },
] as const;

const apiUrl = (
  process.env.NEXT_PUBLIC_API_URL || "http://localhost:8000"
).replace(/\/$/, "");

function formatarMoeda(valor: number) {
  return new Intl.NumberFormat("pt-BR", {
    style: "currency",
    currency: "BRL",
  }).format(valor);
}

function formatarData(data: string | null) {
  if (!data) return "Não informado";

  const dataConvertida = new Date(data);
  if (Number.isNaN(dataConvertida.getTime())) return "Não informado";

  return dataConvertida.toLocaleDateString("pt-BR");
}

export default function AdminPage() {
  const [periodo, setPeriodo] = useState("30");
  const [dados, setDados] = useState<AdminResumo | null>(null);
  const [carregando, setCarregando] = useState(false);
  const [erro, setErro] = useState("");
  const requisicaoEmAndamento = useRef(false);

  const carregarResumo = useCallback(async () => {
    // Evita duas consultas simultâneas, inclusive a repetição do efeito
    // feita pelo React Strict Mode durante o desenvolvimento.
    if (requisicaoEmAndamento.current) return;

    requisicaoEmAndamento.current = true;
    setCarregando(true);
    setErro("");

    try {
      const { data: sessaoData, error: sessaoErro } =
        await supabase.auth.getSession();

      if (sessaoErro) {
        throw new Error("Não foi possível verificar sua sessão.");
      }

      const accessToken = sessaoData.session?.access_token;

      if (!accessToken) {
        throw new Error("Sua sessão expirou. Entre novamente no painel.");
      }

      const resposta = await fetch(
        `${apiUrl}/admin/resumo?periodo=${periodo}`,
        {
          method: "GET",
          headers: {
            Authorization: `Bearer ${accessToken}`,
            Accept: "application/json",
          },
          cache: "no-store",
        }
      );

      const resultado = await resposta.json();

      if (!resposta.ok) {
        throw new Error(
          resultado?.detail || "Não foi possível carregar os indicadores."
        );
      }

      setDados(resultado as AdminResumo);
    } catch (erroConsulta) {
      console.error("Erro ao carregar resumo administrativo:", erroConsulta);
      setErro(
        erroConsulta instanceof Error
          ? erroConsulta.message
          : "Ocorreu um erro ao carregar o painel."
      );
    } finally {
      requisicaoEmAndamento.current = false;
      setCarregando(false);
    }
  }, [periodo]);

  useEffect(() => {
    void carregarResumo();
  }, [carregarResumo]);

  const indicadoresComValores = indicadores.map((item) => {
    let valor: string | number = "—";

    if (dados) {
      if (item.campo === "total_empresas") {
        valor = dados.total_empresas;
      } else if (item.campo === "novos_cadastros") {
        valor = dados.novos_cadastros;
      } else if (item.campo === "assinaturas_ativas") {
        valor = dados.assinaturas.ativas;
      } else if (item.campo === "receita_mensal") {
        valor = formatarMoeda(dados.receita_mensal);
      }
    }

    return { ...item, valor };
  });

  return (
    <main className="admin-page">
      <style>{`
        .admin-page {
          padding: 30px;
          color: #172033;
          width: 100%;
          min-height: 100vh;
          max-width: 1500px;
          margin: 0 auto;
          box-sizing: border-box;
        }

        .admin-page * {
          box-sizing: border-box;
        }

        .admin-header {
          display: flex;
          justify-content: space-between;
          align-items: center;
          gap: 20px;
          margin-bottom: 28px;
          flex-wrap: wrap;
        }

        .admin-header h1 {
          font-size: 27px;
          font-weight: 700;
          margin: 0 0 7px;
        }

        .admin-header p {
          color: #64748b;
          margin: 0;
          font-size: 14px;
        }

        .admin-actions {
          display: flex;
          gap: 10px;
          align-items: center;
        }

        .admin-select,
        .admin-button {
          height: 42px;
          border: 1px solid #e2e8f0;
          border-radius: 9px;
          padding: 0 14px;
          background: white;
          color: #172033;
          font-size: 13px;
        }

        .admin-button {
          background: #2563eb;
          color: white;
          border-color: #2563eb;
          font-weight: 600;
          cursor: pointer;
        }

        .admin-button:hover {
          background: #1d4ed8;
        }

        .admin-grid {
          display: grid;
          grid-template-columns: repeat(4, minmax(0, 1fr));
          gap: 16px;
          margin-bottom: 22px;
        }

        .admin-card,
        .admin-section {
          background: white;
          border: 1px solid #e2e8f0;
          border-radius: 14px;
          box-shadow: 0 2px 8px rgba(15, 23, 42, 0.03);
        }

        .admin-card {
          padding: 21px;
        }

        .card-top {
          display: flex;
          align-items: center;
          justify-content: space-between;
          margin-bottom: 20px;
        }

        .card-title {
          font-size: 13px;
          color: #64748b;
          font-weight: 600;
        }

        .card-icon {
          width: 38px;
          height: 38px;
          display: flex;
          align-items: center;
          justify-content: center;
          background: #eff6ff;
          border-radius: 10px;
          font-size: 18px;
        }

        .card-value {
          font-size: 29px;
          font-weight: 700;
          margin-bottom: 5px;
        }

        .card-description {
          font-size: 12px;
          color: #94a3b8;
        }

        .admin-columns {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 18px;
          margin-bottom: 20px;
        }

        .admin-section {
          padding: 22px;
        }

        .section-title {
          font-size: 16px;
          font-weight: 700;
          margin: 0 0 5px;
        }

        .section-subtitle {
          color: #94a3b8;
          font-size: 12px;
          margin: 0 0 23px;
        }

        .plan-row,
        .status-row {
          display: flex;
          align-items: center;
          justify-content: space-between;
          padding: 13px 0;
          border-bottom: 1px solid #f1f5f9;
        }

        .plan-row:last-child,
        .status-row:last-child {
          border-bottom: none;
        }

        .plan-name {
          font-size: 14px;
          font-weight: 600;
        }

        .plan-description {
          font-size: 12px;
          color: #94a3b8;
          margin-top: 4px;
        }

        .plan-value,
        .status-value {
          font-size: 17px;
          font-weight: 700;
          color: #64748b;
        }

        .status-name {
          display: flex;
          align-items: center;
          gap: 9px;
          font-size: 13px;
          color: #475569;
        }

        .status-dot {
          width: 9px;
          height: 9px;
          border-radius: 50%;
        }

        .admin-table-wrapper {
          overflow-x: auto;
        }

        .admin-table {
          width: 100%;
          border-collapse: collapse;
          text-align: left;
        }

        .admin-table th {
          padding: 13px 10px;
          color: #64748b;
          font-size: 11px;
          font-weight: 700;
          text-transform: uppercase;
          border-bottom: 1px solid #e2e8f0;
        }

        .admin-table td {
          padding: 17px 10px;
          font-size: 13px;
          color: #64748b;
          border-bottom: 1px solid #f1f5f9;
        }

        .empty-message {
          text-align: center;
          padding: 35px 15px;
          color: #94a3b8;
          font-size: 13px;
        }

        .integration-note {
          margin-top: 20px;
          padding: 13px 16px;
          background: #eff6ff;
          border: 1px solid #dbeafe;
          border-radius: 9px;
          color: #1e40af;
          font-size: 12px;
        }

        @media (max-width: 1100px) {
          .admin-grid {
            grid-template-columns: repeat(2, minmax(0, 1fr));
          }
        }

        @media (max-width: 700px) {
          .admin-page {
            padding: 20px 14px;
          }

          .admin-header h1 {
            font-size: 23px;
          }

          .admin-grid,
          .admin-columns {
            grid-template-columns: 1fr;
          }

          .admin-actions {
            width: 100%;
          }

          .admin-select {
            flex: 1;
          }
        }
      `}</style>

      <header className="admin-header">
        <div>
          <h1>Painel administrativo</h1>
          <p>Visão geral do Use Orçamentos</p>
        </div>

        <div className="admin-actions">
          <select
            className="admin-select"
            value={periodo}
            onChange={(e) => setPeriodo(e.target.value)}
          >
            <option value="7">Últimos 7 dias</option>
            <option value="30">Últimos 30 dias</option>
            <option value="90">Últimos 90 dias</option>
            <option value="365">Último ano</option>
          </select>

          <button
            className="admin-button"
            onClick={() => void carregarResumo()}
            disabled={carregando}
          >
            {carregando ? "Carregando..." : "↻ Atualizar"}
          </button>
        </div>
      </header>

      <section className="admin-grid">
        {indicadoresComValores.map((item) => (
          <article className="admin-card" key={item.titulo}>
            <div className="card-top">
              <span className="card-title">{item.titulo}</span>
              <span className="card-icon">{item.icone}</span>
            </div>

            <div className="card-value">{item.valor}</div>
            <div className="card-description">{item.descricao}</div>
          </article>
        ))}
      </section>

      <section className="admin-columns">
        <article className="admin-section">
          <h2 className="section-title">Empresas por plano</h2>
          <p className="section-subtitle">
            Distribuição dos usuários cadastrados
          </p>

          {planos.map((plano) => (
            <div className="plan-row" key={plano.nome}>
              <div>
                <div className="plan-name">{plano.nome}</div>
                <div className="plan-description">{plano.descricao}</div>
              </div>
              <div className="plan-value">
                {dados ? dados.empresas_por_plano[plano.nome] ?? 0 : "—"}
              </div>
            </div>
          ))}
        </article>

        <article className="admin-section">
          <h2 className="section-title">Situação das assinaturas</h2>
          <p className="section-subtitle">
            Acompanhamento das assinaturas
          </p>

          {statusAssinaturas.map((status) => (
            <div className="status-row" key={status.nome}>
              <div className="status-name">
                <span
                  className="status-dot"
                  style={{ background: status.cor }}
                />
                {status.nome}
              </div>
              <div className="status-value">
                {dados ? dados.assinaturas[status.campo] : "—"}
              </div>
            </div>
          ))}
        </article>
      </section>

      <section className="admin-section">
        <h2 className="section-title">Últimos cadastros</h2>
        <p className="section-subtitle">
          Empresas cadastradas recentemente
        </p>

        <div className="admin-table-wrapper">
          <table className="admin-table">
            <thead>
              <tr>
                <th>Empresa</th>
                <th>Responsável</th>
                <th>Plano</th>
                <th>Data do cadastro</th>
              </tr>
            </thead>

            <tbody>
              {dados?.ultimos_cadastros.length ? (
                dados.ultimos_cadastros.map((cadastro, indice) => (
                  <tr key={`${cadastro.email}-${cadastro.data_cadastro}-${indice}`}>
                    <td>{cadastro.empresa}</td>
                    <td>{cadastro.responsavel}</td>
                    <td>{cadastro.plano}</td>
                    <td>{formatarData(cadastro.data_cadastro)}</td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan={4}>
                    <div className="empty-message">
                      {carregando
                        ? "Carregando cadastros..."
                        : dados
                          ? "Nenhum cadastro encontrado."
                          : "Os cadastros serão exibidos após a conexão com o servidor."}
                    </div>
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </section>

      {erro ? (
        <div className="integration-note" role="alert">
          <strong>Não foi possível atualizar o painel:</strong> {erro}
        </div>
      ) : (
        <div className="integration-note" role="status">
          {carregando
            ? "Atualizando indicadores..."
            : dados
              ? `Dados atualizados. Período consultado: últimos ${dados.periodo_dias} dias.`
              : "Aguardando dados do servidor."}
        </div>
      )}
    </main>
  );
}
