
'use client';

import { useState } from 'react';
import Link from 'next/link';
import { supabase } from '../../../lib/supabase';

export default function RecuperarSenhaPage() {
  const [email, setEmail] = useState('');
  const [carregando, setCarregando] = useState(false);
  const [mensagem, setMensagem] = useState('');
  const [erro, setErro] = useState(false);

  async function enviarLink(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();

    setMensagem('');
    setErro(false);

    const emailLimpo = email.trim();

    if (!emailLimpo) {
      setErro(true);
      setMensagem('Informe seu e-mail.');
      return;
    }

    setCarregando(true);

    try {
      const { error } = await supabase.auth.resetPasswordForEmail(
        emailLimpo,
        {
          redirectTo: `${window.location.origin}/redefinir-senha`,
        }
      );

      if (error) {
        throw error;
      }

      setMensagem(
        'Se o e-mail estiver cadastrado, você receberá um link para redefinir sua senha. Verifique também sua caixa de spam.'
      );
    } catch (error) {
      console.error('Erro ao solicitar recuperação de senha:', error);

      setErro(true);
      setMensagem(
        'Não foi possível enviar a solicitação. Tente novamente em alguns instantes.'
      );
    } finally {
      setCarregando(false);
    }
  }

  return (
    <main
      className="login-page"
      style={{
        display: 'flex',
        minHeight: '100dvh',
        alignItems: 'center',
        justifyContent: 'center',
        padding: '24px',
      }}
    >
      <div
        className="login-layout"
        style={{
          display: 'flex',
          width: '100%',
          maxWidth: '480px',
          minHeight: 'auto',
          justifyContent: 'center',
          borderRadius: '20px',
        }}
      >
        <section
          className="login-form-side"
          style={{
            width: '100%',
            padding: '52px 42px',
          }}
        >
          <div
            className="login-form-card"
            style={{
              maxWidth: '100%',
              margin: 0,
            }}
          >
            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: '11px',
                marginBottom: '38px',
              }}
            >
              <div
                style={{
                  display: 'grid',
                  width: '43px',
                  height: '43px',
                  flexShrink: 0,
                  placeItems: 'center',
                  borderRadius: '12px',
                  background: '#eff6ff',
                  color: '#2563eb',
                  fontSize: '23px',
                  fontWeight: 800,
                }}
              >
                U
              </div>

              <div>
                <strong
                  style={{
                    display: 'block',
                    color: '#172033',
                    fontSize: '15px',
                    fontWeight: 800,
                  }}
                >
                  Use Orçamentos
                </strong>

                <span
                  style={{
                    color: '#94a3b8',
                    fontSize: '9px',
                    fontWeight: 700,
                    letterSpacing: '1.5px',
                  }}
                >
                  SIMPLES. PROFISSIONAL.
                </span>
              </div>
            </div>

            <div className="login-form-heading">
              <span className="login-form-overline">
                RECUPERAÇÃO DE ACESSO
              </span>

              <h2>Esqueceu sua senha?</h2>

              <p>
                Não se preocupe! Informe seu e-mail cadastrado e enviaremos
                um link para você criar uma nova senha.
              </p>
            </div>

            <form className="login-form" onSubmit={enviarLink}>
              <div className="login-field">
                <label htmlFor="email">E-mail cadastrado</label>

                <div className="login-input-wrap">
                  <input
                    id="email"
                    type="email"
                    placeholder="seu@email.com"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    autoComplete="email"
                    required
                    disabled={carregando}
                  />
                </div>
              </div>

              <button
                type="submit"
                className="login-submit"
                disabled={carregando}
              >
                {carregando ? 'Enviando...' : 'Enviar link de recuperação'}
              </button>

              {mensagem && (
                <div
                  className={`login-message ${
                    erro
                      ? 'login-message-error'
                      : 'login-message-info'
                  }`}
                  role="status"
                >
                  {mensagem}
                </div>
              )}
            </form>

            <div className="login-signup">
              <Link href="/login">
                ← Voltar para o login
              </Link>
            </div>

            <div
              style={{
                marginTop: '35px',
                paddingTop: '18px',
                borderTop: '1px solid #eef2f7',
                color: '#94a3b8',
                fontSize: '10px',
                textAlign: 'center',
              }}
            >
              Seus dados estão protegidos.
            </div>
          </div>
        </section>
      </div>
    </main>
  );
}
