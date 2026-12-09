"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { supabase } from "../../../lib/supabase";

const API_URL =
  process.env.NEXT_PUBLIC_API_URL || "http://127.0.0.1:8000";

const TEXTO_CONFIRMACAO = "EXCLUIR MINHA CONTA";

type UsuarioConta = {
  id: string;
  email: string;
  created_at: string | null;
};

const estilos = {
  pagina: {
    maxWidth: "1100px",
    margin: "0 auto",
    padding: "32px 24px 56px",
    color: "#172033",
    boxSizing: "border-box" as const,
  },
  cartao: {
    background: "#ffffff",
    border: "1px solid #e2e8f0",
    borderRadius: "16px",
    padding: "24px",
    boxShadow: "0 4px 16px rgba(15, 23, 42, 0.035)",
    minWidth: 0,
  },
  tituloSecao: {
    margin: 0,
    fontSize: "18px",
    fontWeight: 700,
    color: "#172033",
  },
  descricao: {
    margin: "7px 0 0",
    color: "#64748b",
    fontSize: "14px",
    lineHeight: 1.6,
  },
  rotulo: {
    display: "block",
    marginBottom: "8px",
    color: "#334155",
    fontSize: "13px",
    fontWeight: 600,
  },
  campo: {
    width: "100%",
    minWidth: 0,
    boxSizing: "border-box" as const,
    padding: "12px 14px",
    border: "1px solid #dbe3ef",
    borderRadius: "10px",
    background: "#ffffff",
    color: "#172033",
    fontSize: "14px",
    outlineColor: "#2563eb",
  },
};

function formatarData(data: string | null) {
  if (!data) return "Não disponível";

  const valor = new Date(data);
  if (Number.isNaN(valor.getTime())) return "Não disponível";

  return valor.toLocaleDateString("pt-BR", {
    day: "2-digit",
    month: "long",
    year: "numeric",
  });
}

export default function MinhaContaPage() {
  const router = useRouter();

  const [usuario, setUsuario] = useState<UsuarioConta | null>(null);
  const [carregando, setCarregando] = useState(true);
  const [mensagem, setMensagem] = useState("");
  const [tipoMensagem, setTipoMensagem] = useState<"erro" | "sucesso">("erro");

  const [confirmacao, setConfirmacao] = useState("");
  const [senha, setSenha] = useState("");
  const [excluindo, setExcluindo] = useState(false);

  useEffect(() => {
    void carregarConta();
  }, []);

  async function carregarConta() {
    setCarregando(true);
    setMensagem("");

    try {
      const {
        data: { user },
        error,
      } = await supabase.auth.getUser();

      if (error || !user) {
        router.replace("/login");
        return;
      }

      setUsuario({
        id: user.id,
        email: user.email || "",
        created_at: user.created_at || null,
      });
    } catch (erro) {
      console.error("ERRO AO CARREGAR CONTA:", erro);
      setMensagem("Não foi possível carregar os dados da sua conta.");
      setTipoMensagem("erro");
    } finally {
      setCarregando(false);
    }
  }

  async function excluirConta() {
    if (excluindo) return;

    setMensagem("");

    if (!usuario?.email) {
      setMensagem(
        "Não foi possível identificar o e-mail da conta. Saia e entre novamente."
      );
      setTipoMensagem("erro");
      return;
    }

    if (confirmacao.trim() !== TEXTO_CONFIRMACAO) {
      setMensagem(`Digite exatamente: ${TEXTO_CONFIRMACAO}`);
      setTipoMensagem("erro");
      return;
    }

    if (!senha) {
      setMensagem("Informe sua senha para confirmar sua identidade.");
      setTipoMensagem("erro");
      return;
    }

    setExcluindo(true);

    try {
      // A senha é validada diretamente pelo Supabase Auth.
      // Ela nunca é enviada ao backend do Orçamentos Online.
      const {
        data: autenticacao,
        error: erroAutenticacao,
      } = await supabase.auth.signInWithPassword({
        email: usuario.email,
        password: senha,
      });

      if (erroAutenticacao || !autenticacao.session) {
        throw new Error(
          "Não foi possível confirmar sua senha. Verifique os dados e tente novamente."
        );
      }

      const resposta = await fetch(`${API_URL}/conta/minha`, {
        method: "DELETE",
        headers: {
          Authorization: `Bearer ${autenticacao.session.access_token}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          confirmacao: TEXTO_CONFIRMACAO,
        }),
        cache: "no-store",
      });

      let dados: { detail?: string; mensagem?: string; conta_excluida?: boolean } = {};

      try {
        dados = await resposta.json();
      } catch {
        // Mantém uma mensagem controlada caso a API não retorne JSON.
      }

      if (!resposta.ok) {
        throw new Error(
          dados.detail ||
            dados.mensagem ||
            "Não foi possível concluir a exclusão da conta."
        );
      }

      if (!dados.conta_excluida) {
        throw new Error(
          "O servidor não confirmou a exclusão da conta. Entre em contato com o suporte."
        );
      }

      // A API já removeu o usuário do Auth; o signOut limpa a sessão local.
      await supabase.auth.signOut();
      router.replace("/login");
    } catch (erro) {
      console.error("ERRO AO EXCLUIR CONTA:", erro);
      setMensagem(
        erro instanceof Error
          ? erro.message
          : "Ocorreu um erro ao tentar excluir sua conta."
      );
      setTipoMensagem("erro");
    } finally {
      setExcluindo(false);
    }
  }

  if (carregando) {
    return (
      <main style={estilos.pagina}>
        <section style={estilos.cartao}>
          <h1 style={estilos.tituloSecao}>Carregando sua conta...</h1>
          <p style={estilos.descricao}>
            Aguarde enquanto buscamos suas informações.
          </p>
        </section>
      </main>
    );
  }

  return (
    <main className="minha-conta-pagina" style={estilos.pagina}>
      <style>{`
        .minha-conta-campo:focus {
          border-color: #2563eb !important;
          box-shadow: 0 0 0 3px rgba(37, 99, 235, 0.10);
          outline: none;
        }

        .minha-conta-botao {
          transition: filter 0.2s ease, background 0.2s ease;
        }

        .minha-conta-botao:hover:not(:disabled) {
          filter: brightness(0.95);
        }

        @media (max-width: 600px) {
          .minha-conta-pagina {
            padding: 24px 16px 40px !important;
          }

          .minha-conta-cartao {
            padding: 18px !important;
          }

          .minha-conta-botao {
            width: 100%;
          }
        }
      `}</style>

      <header style={{ marginBottom: "28px" }}>
        <div
          style={{
            color: "#2563eb",
            fontSize: "11px",
            fontWeight: 800,
            letterSpacing: "1.5px",
            marginBottom: "10px",
          }}
        >
          CONFIGURAÇÕES
        </div>

        <h1
          style={{
            margin: 0,
            fontSize: "clamp(28px, 4vw, 36px)",
            fontWeight: 800,
            letterSpacing: "-1px",
          }}
        >
          Minha conta
        </h1>

        <p style={estilos.descricao}>
          Consulte seus dados de acesso e gerencie a segurança da sua conta.
        </p>
      </header>

      {mensagem && (
        <div
          role="alert"
          style={{
            marginBottom: "22px",
            padding: "15px 18px",
            border: `1px solid ${tipoMensagem === "erro" ? "#fecaca" : "#bbf7d0"}`,
            borderRadius: "12px",
            background: tipoMensagem === "erro" ? "#fef2f2" : "#f0fdf4",
            color: tipoMensagem === "erro" ? "#991b1b" : "#166534",
            fontSize: "14px",
            lineHeight: 1.6,
            overflowWrap: "anywhere",
          }}
        >
          {mensagem}
        </div>
      )}

      <div style={{ display: "grid", gap: "22px" }}>
        <section className="minha-conta-cartao" style={estilos.cartao}>
          <div
            style={{
              display: "flex",
              alignItems: "flex-start",
              gap: "14px",
              marginBottom: "24px",
            }}
          >
            <div
              aria-hidden="true"
              style={{
                width: "44px",
                height: "44px",
                flexShrink: 0,
                display: "grid",
                placeItems: "center",
                borderRadius: "12px",
                background: "#eff6ff",
                color: "#2563eb",
                fontSize: "21px",
              }}
            >
              ♙
            </div>

            <div>
              <h2 style={estilos.tituloSecao}>Dados da conta</h2>
              <p style={estilos.descricao}>
                Informações utilizadas para acessar o Orçamentos Online.
              </p>
            </div>
          </div>

          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 260px), 1fr))",
              gap: "20px",
            }}
          >
            <div>
              <span style={estilos.rotulo}>E-mail de acesso</span>
              <div
                style={{
                  padding: "12px 14px",
                  border: "1px solid #e2e8f0",
                  borderRadius: "10px",
                  background: "#f8fafc",
                  color: "#334155",
                  fontSize: "14px",
                  overflowWrap: "anywhere",
                }}
              >
                {usuario?.email || "Não disponível"}
              </div>
            </div>

            <div>
              <span style={estilos.rotulo}>Conta criada em</span>
              <div
                style={{
                  padding: "12px 14px",
                  border: "1px solid #e2e8f0",
                  borderRadius: "10px",
                  background: "#f8fafc",
                  color: "#334155",
                  fontSize: "14px",
                }}
              >
                {formatarData(usuario?.created_at || null)}
              </div>
            </div>
          </div>

          <p
            style={{
              ...estilos.descricao,
              marginTop: "18px",
            }}
          >
            Os dados comerciais, endereço e logotipo são administrados na
            página <strong>Minha empresa</strong>.
          </p>
        </section>

        <section
          className="minha-conta-cartao"
          style={{
            ...estilos.cartao,
            borderColor: "#fecaca",
          }}
        >
          <div
            style={{
              display: "flex",
              alignItems: "flex-start",
              gap: "14px",
              marginBottom: "20px",
            }}
          >
            <div
              aria-hidden="true"
              style={{
                width: "44px",
                height: "44px",
                flexShrink: 0,
                display: "grid",
                placeItems: "center",
                borderRadius: "12px",
                background: "#fef2f2",
                color: "#b91c1c",
                fontSize: "21px",
              }}
            >
              !
            </div>

            <div>
              <h2 style={{ ...estilos.tituloSecao, color: "#991b1b" }}>
                Excluir minha conta
              </h2>
              <p style={estilos.descricao}>
                Esta ação é permanente e não poderá ser desfeita.
              </p>
            </div>
          </div>

          <div
            style={{
              padding: "16px 18px",
              border: "1px solid #fecaca",
              borderRadius: "12px",
              background: "#fff7f7",
              color: "#7f1d1d",
              fontSize: "13px",
              lineHeight: 1.7,
              marginBottom: "22px",
            }}
          >
            <strong>Antes de continuar, saiba que:</strong>
            <ul style={{ margin: "10px 0 0", paddingLeft: "20px" }}>
              <li>Os dados da empresa, clientes, produtos e orçamentos serão removidos.</li>
              <li>Os links públicos dos orçamentos deixarão de funcionar.</li>
              <li>Os arquivos de logotipo armazenados nesta conta serão removidos.</li>
              <li>As assinaturas vinculadas serão verificadas e, quando necessário, canceladas no Mercado Pago antes da exclusão.</li>
              <li>Informações que precisem ser mantidas por obrigação legal poderão estar sujeitas a retenção pelo prazo aplicável.</li>
            </ul>
          </div>

          <div style={{ display: "grid", gap: "16px", maxWidth: "560px" }}>
            <div>
              <label htmlFor="confirmacao-exclusao" style={estilos.rotulo}>
                Para confirmar, digite: {TEXTO_CONFIRMACAO}
              </label>
              <input
                id="confirmacao-exclusao"
                className="minha-conta-campo"
                type="text"
                autoComplete="off"
                value={confirmacao}
                onChange={(event) => setConfirmacao(event.target.value)}
                placeholder={TEXTO_CONFIRMACAO}
                style={estilos.campo}
                disabled={excluindo}
              />
            </div>

            <div>
              <label htmlFor="senha-exclusao" style={estilos.rotulo}>
                Confirme sua senha
              </label>
              <input
                id="senha-exclusao"
                className="minha-conta-campo"
                type="password"
                autoComplete="current-password"
                value={senha}
                onChange={(event) => setSenha(event.target.value)}
                placeholder="Digite sua senha atual"
                style={estilos.campo}
                disabled={excluindo}
              />
              <p style={{ ...estilos.descricao, fontSize: "12px" }}>
                Sua senha é validada diretamente pelo Supabase e não é enviada
                ao nosso backend.
              </p>
            </div>

            <button
              type="button"
              className="minha-conta-botao"
              onClick={() => void excluirConta()}
              disabled={
                excluindo ||
                confirmacao.trim() !== TEXTO_CONFIRMACAO ||
                !senha
              }
              style={{
                display: "inline-flex",
                alignItems: "center",
                justifyContent: "center",
                gap: "8px",
                width: "100%",
                padding: "14px 20px",
                border: "none",
                borderRadius: "10px",
                background: "#b91c1c",
                color: "#ffffff",
                fontSize: "14px",
                fontWeight: 800,
                cursor: excluindo ? "wait" : "pointer",
                opacity:
                  excluindo ||
                  confirmacao.trim() !== TEXTO_CONFIRMACAO ||
                  !senha
                    ? 0.55
                    : 1,
              }}
            >
              {excluindo ? "Processando exclusão..." : "Confirmar exclusão permanente"}
            </button>
          </div>
        </section>
      </div>
    </main>
  );
}