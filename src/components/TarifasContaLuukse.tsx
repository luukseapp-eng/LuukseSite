import styles from './TarifasContaLuukse.module.css'

// Pedido do Asaas na homologação BaaS (chamado 2072701, resposta de 09/12/2026): deixar claro que a LUUKSE não cobra
// tarifa própria do motorista pela conta de pagamento. Fica fora do texto jurídico (src/content/termos.html é gerado
// de legal/termos.md e uma nova geração apagaria o quadro). Não usar "grátis" nem "sem nenhuma tarifa".
export const ASAAS_PRECOS_URL = 'https://www.asaas.com/precos-e-taxas'

export default function TarifasContaLuukse() {
  return (
    <section className={styles.box} aria-labelledby="tarifas-conta-luukse">
      <h2 id="tarifas-conta-luukse">Tarifas da LUUKSE pela conta de pagamento do motorista</h2>
      <p>
        A LUUKSE não cobra do motorista nenhuma tarifa pela conta de pagamento no Asaas, seja na abertura, na
        manutenção, no recebimento dos ganhos, no Pix ou no saque. Os serviços financeiros são prestados pelo Asaas,
        instituição de pagamento autorizada pelo Banco Central. Se houver alguma tarifa do próprio Asaas, ela segue a
        tabela do Asaas (
        <a href={ASAAS_PRECOS_URL} target="_blank" rel="noopener">
          {ASAAS_PRECOS_URL}
        </a>
        ), conforme a Tabela 6.4 abaixo.
      </p>
    </section>
  )
}
