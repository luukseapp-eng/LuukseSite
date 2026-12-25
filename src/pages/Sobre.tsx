import { Link } from 'react-router-dom'
import PageShell from './PageShell'

export default function Sobre() {
  return (
    <PageShell
      title="Sobre a LUUKSE"
      lead="Mobilidade privada para quem valoriza tempo, conforto, discrição e excelência."
    >
      <h2>Quem somos</h2>
      <p>
        A LUUKSE nasce da convicção de que deslocar-se pode e deve ser uma extensão do padrão
        que você já exige em outras áreas da vida. Não somos uma corrida comum. Somos presença,
        protocolo e cuidado em cada trajeto.
      </p>
      <p>
        Nosso propósito é oferecer mobilidade privada com excelência consistente: veículos
        selecionados, motoristas formados pela Academia LUUKSE e uma experiência personalizada,
        do guarda-chuva à conversa, do silêncio à pontualidade.
      </p>
      <h2>O que nos move</h2>
      <ul>
        <li>Tempo tratado com respeito absoluto</li>
        <li>Discrição como padrão, não como detalhe</li>
        <li>Atendimento que antecipa preferências</li>
        <li>Excelência treinada, reconhecida e sustentada</li>
      </ul>
      <h2>Uma marca, um padrão</h2>
      <p>
        Tudo o que construímos (planos, Academia, Programa Excelência e parcerias) existe para
        proteger a experiência de quem confia na LUUKSE. Expansão só acontece quando esse padrão
        pode ser entregue com consistência.
      </p>
      <p>
        Conheça como reconhecemos os melhores motoristas no{' '}
        <Link to="/excelencia">Programa Excelência LUUKSE</Link>.
      </p>
    </PageShell>
  )
}
