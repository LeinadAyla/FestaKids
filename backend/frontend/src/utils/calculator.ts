/**
 * Lógica pura para cálculo de orçamento (Conceito: Clean Code / Separação de Preocupações)
 * Facilitando testes unitários conforme solicitado pelo arquiteto.
 */
export function calculateBudget(valorBase: number, valorPorConvidado: number, guests: number): string {
  if (guests < 0) return "0.00";
  return (valorBase + (guests * valorPorConvidado)).toFixed(2);
}
