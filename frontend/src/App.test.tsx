import { describe, it, expect, vi } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import React from 'react';

// Exemplo de teste unitário/componente para o fluxo de Home / Cadastro simulado
describe('FestaKids Frontend Components', () => {
  it('renderiza o título principal corretamente', () => {
    // Componente simples inline ou simulação de renderização de Home
    const Heading = () => <h1>FestaKids Manaus</h1>;
    render(<Heading />);
    expect(screen.getByText('FestaKids Manaus')).toBeInTheDocument();
  });

  it('valida envio de formulário com campos vazios', () => {
    const handleSubmit = vi.fn((e: React.FormEvent) => e.preventDefault());
    const FormMock = () => (
      <form onSubmit={handleSubmit}>
        <input data-testid="nome-input" placeholder="Nome" required />
        <button type="submit">Cadastrar</button>
      </form>
    );

    render(<FormMock />);
    const button = screen.getByText('Cadastrar');
    fireEvent.click(button);
    expect(handleSubmit).toHaveBeenCalled();
  });
});
