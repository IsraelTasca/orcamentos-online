
'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { supabase } from '../../../lib/supabase';

export default function RedefinirSenhaPage() {
  const [sessaoValida, setSessaoValida] = useState(false);
  const [verificando, setVerificando] = useState(true);
  const [senha, setSenha] = useState('');
  const [confirmarSenha, setConfirmarSenha] = useState('');
  const [carregando, setCarregando] = useState(false);
  const [mensagem, setMensagem] = useState('');
  const [erro, setErro] = useState(false);
  const [sucesso, setSucesso] = useState(false);

  useEffect(() => {
    const {
      data: { subscription },
    } = supabase.auth.onAuthStateChange((event) => {
      if (event === 'PASSWORD_RECOVERY') {
        setSessaoValida(true);
        setVerificando(false);
      }
    });

    return () => {
      subscription.unsubscribe();
    };
  }, []);

  async function atualizarSenha(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();

    setMensagem('');
    setErro(false);

    if (senha.length < 6) {
      setErro(true);
      setMensagem('A senha deve ter pelo menos 6 caracteres.');
      return;
    }

    if (senha !== confirmarSenha) {
      setErro(true);
      setMensagem('As senhas informadas não são iguais.');
      return;
    }

    setCarregando(true);

    try {
      const { error } = await supabase.auth.updateUser({
        password: senha,
      });

      if (error) {
        throw error;
      }

      setSucesso(true);
      setMensagem('Sua senha foi alterada com sucesso!');
      setSenha('');
      setConfirmarSenha('');
    } catch (error) {
      console.error('Erro ao redefinir senha:', error);

      setErro(true);
      setMensagem(
        'Não foi possível alterar sua senha. Solicite um novo link de recuperação e tente novamente.'
      );
    } finally {
      setCarregando(false);
    }
  }

  if (verificando) {
    return (
      <main className="login-page">
        <div
          style={{
            color: '#64748b',
            fontSize: '13px',
            textAlign: 'center',
          }}
        >
          Verificando link de recuperação...
        </div>
      </main>
    );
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

            {!sessaoValida ? (
              <>
                <div className="login-form-heading">
                  <span className="login-form-overline">
                    LINK INVÁLIDO OU EXPIRADO
                  </span>

                  <h2>Não foi possível continuar</h2>

                  <p>
                    O link de recuperação não é válido ou já expirou.
                    Solicite um novo link para redefinir sua senha.
                  </p>
                </div>

                <Link
                  href="/recuperar-senha"
                  className="login-submit"
                  style={{
                    textDecoration: 'none',
                  }}
                >
                  Solicitar novo link
                </Link>
              </>
            ) : sucesso ? (
              <>
                <div className="login-form-heading">
                  <span className="login-form-overline">
                    SENHA ATUALIZADA
                  </span>

                  <h2>Tudo certo!</h2>

                  <p>
                    Sua nova senha foi cadastrada. Agora você já pode
                    entrar na sua conta.
                  </p>
                </div>

                <div className="login-message login-message-info">
                  {mensagem}
                </div>

                <div className="login-signup">
                  <Link href="/login">
                    Ir para o login
                  </Link>
                </div>
              </>
            ) : (
              <>
                <div className="login-form-heading">
                  <span className="login-form-overline">
                    NOVA SENHA
                  </span>

                  <h2>Crie sua nova senha</h2>

                  <p>
                    Escolha uma senha nova para acessar sua conta.
                  </p>
                </div>

                <form className="login-form" onSubmit={atualizarSenha}>
                  <div className="login-field">
                    <label htmlFor="senha">Nova senha</label>

                    <div className="login-input-wrap">
                      <input
                        id="senha"
                        type="password"
                        placeholder="Digite sua nova senha"
                        value={senha}
                        onChange={(e) => setSenha(e.target.value)}
                        autoComplete="new-password"
                        required
                        minLength={6}
                        disabled={carregando}
                      />
                    </div>
                  </div>

                  <div className="login-field">
                    <label htmlFor="confirmarSenha">
                      Confirmar nova senha
                    </label>

                    <div className="login-input-wrap">
                      <input
                        id="confirmarSenha"
                        type="password"
                        placeholder="Digite novamente sua senha"
                        value={confirmarSenha}
                        onChange={(e) => setConfirmarSenha(e.target.value)}
                        autoComplete="new-password"
                        required
                        minLength={6}
                        disabled={carregando}
                      />
                    </div>
                  </div>

                  <button
                    type="submit"
                    className="login-submit"
                    disabled={carregando}
                  >
                    {carregando ? 'Salvando...' : 'Salvar nova senha'}
                  </button>

                  {mensagem && (
                    <div
                      className={`login-message ${
                        erro
                          ? 'login-message-error'
                          : 'login-message-info'
                      }`}
                      role="alert"
                    >
                      {mensagem}
                    </div>
                  )}
                </form>
              </>
            )}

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
