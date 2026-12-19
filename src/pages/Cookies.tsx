import PageShell from './PageShell'

export default function Cookies() {
  return (
    <PageShell
      title="Cookies"
      lead="Informações sobre o uso de cookies e tecnologias semelhantes no site LUUKSE."
    >
      <h2>O que são cookies</h2>
      <p>
        Cookies são pequenos arquivos armazenados no seu dispositivo para lembrar preferências,
        entender o uso do site e melhorar a experiência de navegação.
      </p>
      <h2>O que o site usa hoje</h2>
      <ul>
        <li>
          <strong>Necessários</strong>: o site guarda no seu navegador (armazenamento local) a escolha que
          você fez no aviso de cookies, para não perguntar de novo a cada página. Sem isso o aviso
          apareceria sempre.
        </li>
      </ul>
      <p>
        Hoje o site <strong>não</strong> usa cookies de análise, de preferências nem de marketing. As fontes
        de letra são servidas pelo próprio site, sem chamar serviços de terceiros.
      </p>
      <h2>Se isso mudar</h2>
      <p>
        Se um dia o site passar a usar recursos de análise ou de marketing, eles só serão ativados
        depois do seu consentimento no aviso de cookies, e esta página será atualizada.
      </p>
      <h2>Gestão</h2>
      <p>
        Você pode mudar sua escolha a qualquer momento pelo link “Preferências de cookies”, no rodapé do
        site. Também pode apagar os dados do site nas configurações do seu navegador.
      </p>
      <h2>Atualizações</h2>
      <p>
        Esta página pode ser revisada conforme evoluirmos nossas práticas. Em caso de dúvida,
        fale conosco pela página de Contato.
      </p>
      <p>Última atualização: dezembro de 2026.</p>
    </PageShell>
  )
}
