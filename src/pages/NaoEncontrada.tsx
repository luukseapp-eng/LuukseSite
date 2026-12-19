import { Link } from 'react-router-dom'
import PageShell from './PageShell'

/** 404 amigável (auditoria de 19/12/2026): endereço que não existe no site. */
export default function NaoEncontrada() {
  return (
    <PageShell title="Página não encontrada" lead="O endereço que você abriu não existe no site LUUKSE.">
      <p>
        Confira o link ou volte para a <Link to="/">página inicial</Link>. Se precisar falar com a gente, use a
        página de <Link to="/contato">Contato</Link>.
      </p>
    </PageShell>
  )
}
