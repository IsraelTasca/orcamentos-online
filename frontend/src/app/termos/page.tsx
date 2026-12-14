
export default function TermosPage() {
  const sections = [
    {
      title: "1. Identificação da plataforma",
      body: `O Orçamentos Online é uma plataforma digital destinada a profissionais autônomos, prestadores de serviços e empresas, oferecendo ferramentas para cadastro e organização de clientes, produtos e serviços, elaboração de orçamentos, geração de documentos em PDF e compartilhamento de orçamentos por meio de links.

Responsável pela plataforma: Israel Monteiro Tasca
E-mail oficial de contato: contato.useorcamentos@gmail.com

A plataforma é disponibilizada por meio do endereço eletrônico useorcamentos.com.br e de seus ambientes e funcionalidades associados.`,
    },
    {
      title: "2. Aceitação dos Termos de Uso",
      body: `Ao criar uma conta, acessar ou utilizar o Orçamentos Online, o usuário declara que leu e concorda com estes Termos de Uso e com a Política de Privacidade.

Caso não concorde com alguma disposição, deverá deixar de utilizar a plataforma.

Estes termos estabelecem as condições gerais de acesso e utilização do serviço, sem afastar os direitos assegurados pela legislação brasileira, especialmente pelo Código de Defesa do Consumidor e pela Lei Geral de Proteção de Dados Pessoais (LGPD), quando aplicáveis.`,
    },
    {
      title: "3. Cadastro e segurança da conta",
      body: `Para utilizar as funcionalidades da plataforma, o usuário deverá realizar um cadastro e fornecer informações verdadeiras, completas e atualizadas.

O usuário é responsável por:
• Manter a confidencialidade de sua senha e dos meios de acesso;
• Não compartilhar suas credenciais de forma que comprometa a segurança da conta;
• Comunicar qualquer suspeita de acesso não autorizado;
• Manter atualizados seus dados cadastrais;
• Garantir que possui autorização para utilizar os dados e informações inseridos na plataforma.

As atividades realizadas por meio da conta serão consideradas de responsabilidade do respectivo usuário, ressalvadas as hipóteses de responsabilidade previstas em lei.`,
    },
    {
      title: "4. Funcionalidades da plataforma",
      body: `O Orçamentos Online disponibiliza recursos que podem incluir:
• Cadastro e gerenciamento de empresas;
• Cadastro e gerenciamento de clientes;
• Cadastro de produtos e serviços;
• Criação e organização de orçamentos;
• Consulta ao histórico de orçamentos;
• Geração e visualização de documentos em PDF;
• Compartilhamento de orçamentos por links;
• Identificação do plano contratado e acompanhamento de seus limites.

As funcionalidades podem ser aprimoradas, modificadas ou ampliadas ao longo do tempo. A disponibilidade de cada recurso poderá depender das condições técnicas da plataforma e do plano utilizado.`,
    },
    {
      title: "5. Regras de utilização",
      body: `O usuário compromete-se a utilizar a plataforma exclusivamente para finalidades lícitas e de acordo com estes termos.

É proibido:
• Utilizar a plataforma para fraudes ou atividades ilegais;
• Inserir conteúdo que viole direitos de terceiros;
• Utilizar dados pessoais sem autorização ou fundamento legal adequado;
• Tentar acessar contas, informações ou ambientes de outros usuários sem autorização;
• Realizar tentativas de invasão, exploração de vulnerabilidades ou comprometimento da segurança;
• Interferir no funcionamento normal da plataforma;
• Utilizar mecanismos automatizados para prejudicar, sobrecarregar ou explorar indevidamente o serviço;
• Reproduzir, copiar ou comercializar partes da plataforma sem autorização, salvo nas hipóteses permitidas por lei.

O descumprimento dessas regras poderá resultar nas medidas previstas nestes termos.`,
    },
    {
      title: "6. Responsabilidade sobre os dados e orçamentos",
      body: `O usuário é responsável pelas informações inseridas na plataforma, incluindo dados de clientes, produtos, serviços, descrições, preços, quantidades, descontos, prazos, condições comerciais e demais informações utilizadas na elaboração dos orçamentos.

Antes de gerar, baixar ou compartilhar qualquer orçamento, o usuário deverá conferir cuidadosamente seu conteúdo.

O Orçamentos Online funciona como ferramenta de apoio à elaboração e organização de documentos comerciais. Não garante que os dados inseridos estejam corretos, nem substitui a conferência das informações pelo usuário.

O usuário também é responsável por possuir autorização ou outra base legal adequada para inserir e utilizar dados pessoais de seus clientes, fornecedores ou terceiros.`,
    },
    {
      title: "7. Geração de PDF e compartilhamento de links",
      body: `A plataforma permite gerar documentos em PDF e disponibilizar links para consulta de determinados orçamentos.

O usuário é responsável por verificar o conteúdo dos documentos e selecionar corretamente os destinatários antes de realizar qualquer compartilhamento.

Os links públicos de orçamento devem ser tratados como informações acessíveis a qualquer pessoa que possua o endereço do link. Portanto, o usuário deve evitar compartilhar esses endereços com pessoas não autorizadas ou utilizá-los para disponibilizar informações que não devam ser públicas.

O usuário deve comunicar prontamente qualquer suspeita de exposição indevida de informações.`,
    },
    {
      title: "8. Planos, limites e preços",
      body: `A plataforma disponibiliza planos com diferentes limites de utilização:

PLANO FREE
Valor: R$ 0,00
Limite: até 10 orçamentos por ciclo mensal.

PLANO PLUS
Valor: R$ 29,90 por mês
Limite: até 50 orçamentos por ciclo mensal.

PLANO PRO
Valor: R$ 59,90 por mês
Limite: orçamentos ilimitados.

Os recursos disponibilizados são os mesmos nos três planos, sendo a quantidade de orçamentos permitida a principal diferença entre eles.

Os limites são renovados mensalmente, conforme o ciclo aplicável ao plano e às regras operacionais da plataforma.

Os preços e condições apresentados nesta seção correspondem aos valores vigentes na data de atualização destes termos. Eventuais alterações serão informadas antes de produzirem efeitos sobre novas contratações ou renovações, respeitados os direitos dos usuários.

A utilização de um plano gratuito não gera cobrança de assinatura.`,
    },
    {
      title: "9. Pagamentos e renovação das assinaturas",
      body: `A contratação de planos pagos é realizada mediante o fluxo de contratação disponibilizado na plataforma, com processamento de pagamentos por meio do Mercado Pago.

As assinaturas dos planos pagos possuem periodicidade mensal e poderão ser renovadas automaticamente, conforme a autorização concedida pelo usuário no momento da contratação e as condições apresentadas pelo meio de pagamento.

O usuário deverá verificar as informações da contratação, o valor, a periodicidade e as condições de pagamento antes de confirmar a assinatura.

A ativação ou continuidade dos recursos do plano contratado poderá depender da confirmação do pagamento pelo prestador responsável pelo processamento.

Em caso de falha no pagamento, recusa da transação ou impossibilidade de renovação, o acesso aos recursos pagos poderá ser limitado ou suspenso até a regularização, respeitadas as obrigações legais e as condições da contratação.

O Orçamentos Online não armazena os dados completos do cartão de pagamento, quando o processamento dessas informações é realizado diretamente pelo prestador de pagamento.`,
    },
    {
      title: "10. Cancelamento de planos pagos",
      body: `O usuário poderá solicitar o cancelamento de sua assinatura pelos meios disponibilizados na plataforma ou pelo canal oficial de atendimento: contato.useorcamentos@gmail.com.

O cancelamento tem como finalidade impedir futuras renovações e cobranças da assinatura, observadas as condições do ciclo contratado, o processamento pelo prestador de pagamento e os direitos previstos na legislação.

A solicitação de cancelamento não significa, por si só, a exclusão da conta ou dos dados cadastrados.

Eventuais pedidos de reembolso, inclusive aqueles relacionados ao direito de arrependimento nas contratações em que ele seja aplicável, serão tratados conforme a legislação brasileira e as condições legais da contratação.

O usuário deverá guardar a confirmação do pedido de cancelamento e acompanhar a situação da assinatura na plataforma ou no meio de pagamento.`,
    },
    {
      title: "11. Cancelamento da conta e exclusão de dados",
      body: `O usuário poderá solicitar o encerramento de sua conta pelo canal oficial de atendimento ou pelos recursos disponibilizados na plataforma.

O encerramento da conta poderá resultar na exclusão dos dados associados ao cadastro, incluindo informações da empresa, clientes, produtos, serviços e orçamentos, bem como arquivos e logotipos armazenados.

Os links públicos de orçamentos vinculados à conta encerrada poderão deixar de funcionar.

Quando houver assinatura ativa, poderá ser necessário verificar e realizar o cancelamento da recorrência junto ao prestador de pagamento antes da conclusão do encerramento.

A exclusão não impede a conservação de informações quando houver obrigação legal ou regulatória, necessidade de exercício regular de direitos ou outra hipótese autorizada pela legislação.

A exclusão dos dados dos sistemas principais não significa necessariamente eliminação imediata de cópias de segurança, registros técnicos ou informações cuja conservação seja legalmente necessária. O tratamento dessas informações seguirá a Política de Privacidade.`,
    },
    {
      title: "12. Disponibilidade, manutenção e alterações técnicas",
      body: `O Orçamentos Online busca manter seus serviços disponíveis e funcionando adequadamente.

Entretanto, poderão ocorrer interrupções ou limitações decorrentes de:
• Manutenções programadas ou emergenciais;
• Falhas de conexão ou infraestrutura;
• Problemas em serviços de terceiros;
• Atualizações técnicas;
• Incidentes de segurança;
• Eventos de força maior ou situações fora do controle razoável da operação.

Sempre que possível, interrupções relevantes serão comunicadas aos usuários.

A plataforma poderá receber atualizações, correções e melhorias técnicas para aperfeiçoar sua segurança, estabilidade e funcionalidades.`,
    },
    {
      title: "13. Propriedade intelectual",
      body: `A marca Orçamentos Online, sua identidade visual, interface, código-fonte, estrutura, elementos gráficos e demais componentes da plataforma são protegidos pela legislação aplicável.

É proibida a reprodução, distribuição, comercialização, modificação ou exploração desses elementos sem autorização, exceto nas situações permitidas pela legislação.

Os dados e conteúdos inseridos pelo usuário permanecem sujeitos aos direitos e responsabilidades de seus respectivos titulares. O usuário concede à plataforma autorização técnica limitada para armazenar, processar e exibir esses conteúdos na medida necessária à prestação dos serviços contratados.`,
    },
    {
      title: "14. Suspensão ou encerramento por uso indevido",
      body: `A plataforma poderá adotar medidas proporcionais, incluindo advertência, limitação, suspensão ou encerramento de acesso, quando houver indícios fundamentados de:
• Fraude ou tentativa de fraude;
• Violação destes Termos de Uso;
• Atividade ilegal;
• Comprometimento ou risco à segurança da plataforma;
• Violação de direitos de terceiros;
• Utilização que prejudique o funcionamento do serviço ou outros usuários;
• Determinação legal ou de autoridade competente.

Sempre que viável e permitido, o usuário será informado sobre o motivo da medida e poderá entrar em contato pelo canal oficial para apresentar esclarecimentos.

As medidas adotadas não afastam os direitos e obrigações previstos na legislação.`,
    },
    {
      title: "15. Privacidade e proteção de dados",
      body: `O tratamento de dados pessoais realizado no contexto da plataforma é explicado na Política de Privacidade, disponível em useorcamentos.com.br/privacidade.

O usuário deverá consultar a Política de Privacidade e observar suas responsabilidades quanto aos dados pessoais de clientes e terceiros inseridos no sistema.

O tratamento de dados será realizado de acordo com a legislação aplicável, especialmente a Lei Geral de Proteção de Dados Pessoais (Lei nº 13.709/2018).

Solicitações relacionadas à privacidade e aos dados pessoais poderão ser encaminhadas para contato.useorcamentos@gmail.com.`,
    },
    {
      title: "16. Alterações destes Termos",
      body: `Estes Termos de Uso poderão ser atualizados em razão de mudanças nas funcionalidades, nos planos, nas condições comerciais, na operação da plataforma ou na legislação aplicável.

A versão vigente ficará disponível na plataforma, acompanhada da respectiva data de atualização.

Quando houver alterações relevantes, os usuários poderão ser comunicados pelos meios disponíveis, conforme a natureza da mudança e as exigências legais.

A continuidade da utilização da plataforma após a entrada em vigor de alterações será considerada conforme a legislação aplicável, sem prejuízo dos direitos do usuário e das obrigações já constituídas.`,
    },
    {
      title: "17. Legislação aplicável e solução de conflitos",
      body: `Estes Termos de Uso são regidos pelas leis da República Federativa do Brasil.

Eventuais controvérsias deverão ser tratadas preferencialmente por meio de contato direto com a plataforma, sem prejuízo do direito de acesso aos órgãos administrativos e ao Poder Judiciário.

Fica preservada a aplicação das regras legais de competência, inclusive as normas de proteção ao consumidor e o foro legalmente assegurado ao consumidor, quando aplicáveis.`,
    },
    {
      title: "18. Contato",
      body: `Para dúvidas, solicitações, reclamações, cancelamento de conta, questões relacionadas à assinatura ou assuntos referentes a estes Termos de Uso, entre em contato:

Responsável: Israel Monteiro Tasca
E-mail: contato.useorcamentos@gmail.com
Site: https://useorcamentos.com.br`,
    },
  ];

  return (
    <main className="legal-page">
      <style>{`.legal-page{max-width:900px;margin:0 auto;padding:28px 20px 56px;color:#172033}.legal-kicker{font-size:12px;font-weight:800;letter-spacing:.12em;color:#2563eb;margin-bottom:10px}.legal-page h1{font-size:clamp(28px,4vw,38px);margin:0 0 12px;letter-spacing:-.03em}.legal-lead{color:#64748b;line-height:1.7;margin:0 0 24px}.legal-section{background:#fff;border:1px solid #e2e8f0;border-radius:14px;padding:20px;margin:14px 0}.legal-section h2{font-size:18px;margin:0 0 10px}.legal-section p{color:#475569;white-space:pre-line;line-height:1.7;font-size:14px;margin:0}.legal-back{display:inline-block;margin-top:20px;color:#2563eb;text-decoration:none;font-weight:700}@media(max-width:600px){.legal-page{padding:22px 16px 40px}.legal-section{padding:17px}}`}</style>

      <div className="legal-kicker">DOCUMENTO LEGAL</div>

      <h1>Termos de Uso</h1>

      <p className="legal-lead">
        Regras e condições para utilização do Orçamentos Online, seus recursos e planos.
      </p>

      <p style={{ color: "#64748b", fontSize: 13 }}>
        Última atualização: 14 de dezembro de 2026
      </p>

      {sections.map((section) => (
        <section className="legal-section" key={section.title}>
          <h2>{section.title}</h2>
          <p>{section.body}</p>
        </section>
      ))}

      <a className="legal-back" href="/sobre">
        ← Voltar para Sobre / Contato
      </a>
    </main>
  );
}
