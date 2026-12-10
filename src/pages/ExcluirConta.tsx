{/* RASCUNHO — texto para revisão da Angel antes do merge (tarefa do Pedro, 2026-12-10).
    Fontes verificadas: Política de Privacidade, Seções 9.3 e 10.2; LuukseAPI
    src/identity/accountDeletion.js; LuukseApp DeleteAccountScreen. */}
import PageShell from './PageShell'

const PRIVACY_EMAIL = 'privacidade@luukseapp.com'

const mailSubject = 'Privacidade — Exclusão de conta'
const mailBody = [
  'Olá,',
  '',
  'Quero excluir a minha conta LUUKSE.',
  '',
  'Nome completo:',
  'E-mail cadastrado na conta:',
  'Telefone cadastrado na conta:',
  '',
  'Obrigado(a).',
].join('\n')

const mailHref = `mailto:${PRIVACY_EMAIL}?subject=${encodeURIComponent(mailSubject)}&body=${encodeURIComponent(mailBody)}`

export default function ExcluirConta() {
  return (
    <PageShell
      title="Excluir conta"
      lead="Como encerrar a sua conta LUUKSE pelo aplicativo ou pedir a exclusão por e-mail."
    >
      <h2>Pelo aplicativo</h2>
      <p>O jeito mais rápido é encerrar direto no aplicativo:</p>
      <ol>
        <li>Abra o aplicativo LUUKSE e vá em Configurações.</li>
        <li>Toque em “Excluir conta”.</li>
        <li>Confirme com a sua senha atual e toque em “Encerrar conta”.</li>
      </ol>
      <p>
        Se você tiver uma viagem ou reserva em andamento, finalize-a antes de encerrar a
        conta. Se você usa a LUUKSE com mais de um papel (por exemplo, cliente e
        motorista), encerrar pelo aplicativo de um papel só encerra esse papel; os outros
        continuam. O mesmo caminho vale no aplicativo do motorista.
      </p>

      <h2>Por e-mail</h2>
      <p>
        Se não conseguir entrar no aplicativo, peça a exclusão por e-mail ao Encarregado
        de dados da LUUKSE. Escreva para <strong>{PRIVACY_EMAIL}</strong> com o assunto
        “Privacidade — Exclusão de conta”, informando nome completo e o e-mail ou telefone
        cadastrado na conta, para confirmarmos que você é o titular. Respondemos em até
        15 dias. O pedido é gratuito.
      </p>
      <p>
        <a className="btn btn-primary" href={mailHref}>
          Pedir a exclusão por e-mail
        </a>
      </p>

      <h2>O que acontece depois</h2>
      <p>
        Ao encerrar a conta, os seus dados pessoais são anonimizados, o acesso é bloqueado
        e as sessões são encerradas. Arquivos privados e o perfil profissional são
        apagados. Viagens, reservas e registros de auditoria são mantidos pelo prazo
        legal, sem identificação. Depois do encerramento, a LUUKSE guarda apenas nome, CPF
        e e-mail (sem foto nem preferências), por até 5 anos contados da última viagem,
        conforme a Política de Privacidade (Seção 9.3).
      </p>
      <p>
        O encerramento é definitivo: depois de confirmar, você sai da conta e não consegue
        entrar de novo com ela.
      </p>

      <h2>Seus direitos</h2>
      <p>
        A exclusão é um dos direitos previstos no art. 18 da LGPD. Saiba mais sobre os
        seus direitos na <a href="/privacidade">Política de Privacidade (Seção 10)</a> ou
        fale com o Encarregado pelo e-mail {PRIVACY_EMAIL}.
      </p>
      <p>Última atualização: dezembro de 2026.</p>
    </PageShell>
  )
}
