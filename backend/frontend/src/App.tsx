import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { calculateBudget } from './utils/calculator';
import './App.css';

// Importação das imagens locais
import princesasImg from './assets/images/temas/princesas.jpg';
import heroisImg from './assets/images/temas/herois.jpg';
import safariImg from './assets/images/temas/safari.jpg';
import pirataImg from './assets/images/temas/pirata.jpg';
import astronautaImg from './assets/images/temas/astronauta.jpg';
import docesImg from './assets/images/temas/doces.jpg';

const PLACEHOLDER_IMAGE = "https://images.unsplash.com/photo-1530101128230-d7c51c4a15a2?w=800";

interface Theme { id: number | string; nome: string; imagem: string | null; }

export default function App() {
  const [themes, setThemes] = useState<Theme[]>([]);
  const [selectedTheme, setSelectedTheme] = useState<Theme | null>(null);
  const [guests, setGuests] = useState(20);
  const [backendData, setBackendData] = useState({ valorBase: 150, valorPorConvidado: 25 });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch('/v1/temas')
      .then(res => res.json())
      .then(data => {
        setThemes(data);
        setLoading(false);
      })
      .catch(() => {
        setThemes([
          { id: '1', nome: 'Princesas', imagem: 'princesas.jpg' },
          { id: '2', nome: 'Heróis', imagem: 'herois.jpg' },
          { id: '3', nome: 'Safari', imagem: 'safari.jpg' }
        ]);
        setLoading(false);
      });
  }, []);

  const totalValue = calculateBudget(backendData.valorBase, backendData.valorPorConvidado, guests);
  
  const getImageUrl = (path: string | null) => {
    if (!path) return PLACEHOLDER_IMAGE;
    if (path.startsWith('http')) return path;
    const localMap: Record<string, string> = {
      'princesas.jpg': princesasImg, 'herois.jpg': heroisImg, 'safari.jpg': safariImg,
      'pirata.jpg': pirataImg, 'astronauta.jpg': astronautaImg, 'doces.jpg': docesImg
    };
    return localMap[path] || `http://localhost:8080/static/${path}`;
  };

  return (
    <div className="ayla-wrapper">
      {/* HERO SECTION - Cabeçalho de Impacto */}
      <header className="hero-ayla">
        <div className="hero-content">
          <img src="/logo.svg" alt="Mimos da Ayla Logo" style={{ width: '80px', filter: 'brightness(0) invert(1)', marginBottom: '20px' }} />
          <h1 className="hero-title">Mimos da Ayla</h1>
          <p className="hero-tagline">Transformando sonhos em festas memoráveis ✨</p>
          
          <nav className="hero-nav">
            <a href="/">Início</a>
            <a href="/temas.html">Temas</a>
            <a href="#">Sobre Nós</a>
            <a href="#">Orçamento</a>
          </nav>
        </div>
      </header>

      <div className="container-ayla">
        <main>
          {/* BOAS-VINDAS / BRANDING */}
          <section className="ayla-welcome-branding">
            <h1>Onde cada detalhe é um convite ao sonho ✨</h1>
            <p>
              Olá, famílias e sonhadores! Na <strong>Mimos da Ayla</strong>, acreditamos que a infância é feita de memórias coloridas. 
              Nossa curadoria é feita com mãos cuidadosas e um olhar atento a cada laço e cor.
            </p>
          </section>

          <AnimatePresence mode="wait">
            {loading ? (
              <div style={{ textAlign: 'center', padding: '40px' }}>Carregando temas mágicos...</div>
            ) : !selectedTheme ? (
              <motion.div key="list" initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
                {themes.map((tema) => (
                  <section key={tema.id} className="tema-card">
                    <img src={getImageUrl(tema.imagem)} alt={tema.nome} />
                    <div className="tema-content">
                      <h2 style={{ fontFamily: 'Montserrat', fontSize: '1.8rem', margin: '0 0 15px 0' }}>{tema.nome}</h2>
                      <button 
                        onClick={() => setSelectedTheme(tema)}
                        style={{ background: '#FF69B4', color: 'white', border: 'none', padding: '12px 25px', borderRadius: '30px', fontWeight: '900', cursor: 'pointer', fontSize: '0.8rem', textTransform: 'uppercase', letterSpacing: '1px' }}
                      >
                        Ver Orçamento
                      </button>
                    </div>
                  </section>
                ))}
              </motion.div>
            ) : (
              <motion.div key="detail" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
                <section className="tema-card">
                  <img src={getImageUrl(selectedTheme.imagem)} alt={selectedTheme.nome} />
                  <div className="tema-content" style={{ textAlign: 'center' }}>
                    <h2 style={{ fontFamily: 'Montserrat', fontSize: '2.5rem', marginBottom: '20px' }}>{selectedTheme.nome}</h2>

                    {/* Lista de Itens Inclusos (Exemplo: Aventura Pirata) */}
                    <div style={{ textAlign: 'left', background: '#f8fafc', padding: '20px', borderRadius: '15px', marginBottom: '30px', borderLeft: '4px solid #FF69B4' }}>
                      <h3 style={{ fontSize: '1.1rem', marginBottom: '15px', color: '#2D3748' }}>O que está incluso no pacote:</h3>
                      <ul style={{ listStyle: 'none', padding: 0, margin: 0 }}>
                        <li style={{ padding: '5px 0', display: 'flex', gap: '10px' }}>✨ Painel sublimado de 3 metros</li>
                        <li style={{ padding: '5px 0', display: 'flex', gap: '10px' }}>✨ Kit de cilindros personalizados</li>
                        <li style={{ padding: '5px 0', display: 'flex', gap: '10px' }}>✨ 150 balões descontruídos</li>
                        <li style={{ padding: '5px 0', display: 'flex', gap: '10px' }}>✨ Personagens em feltro de luxo</li>
                      </ul>
                    </div>

                    <div style={{ margin: '30px 0', textAlign: 'left' }}>

                      <label style={{ fontSize: '11px', fontWeight: '900', textTransform: 'uppercase', color: '#A0AEC0', letterSpacing: '2px' }}>Pequenos Convidados: {guests}</label>
                      <input type="range" min="10" max="150" value={guests} onChange={(e) => setGuests(parseInt(e.target.value))} style={{ width: '100%', height: '4px', accentColor: '#FF69B4', margin: '20px 0' }} />
                    </div>
                    <div style={{ background: '#fff5f7', padding: '30px', borderRadius: '20px', marginBottom: '30px', border: '1px dashed #FF69B4' }}>
                      <p style={{ color: '#FF69B4', fontWeight: '900', fontSize: '2.5rem', margin: 0 }}>R$ {totalValue}</p>
                    </div>
                    <div style={{ display: 'flex', gap: '15px' }}>
                      <button onClick={() => setSelectedTheme(null)} style={{ flex: 1, padding: '18px', borderRadius: '12px', border: '1px solid #EDF2F7', fontWeight: 'bold', background: 'white' }}>Voltar</button>
                      <a href={`https://api.whatsapp.com/send?phone=5592981678442&text=Olá, gostaria de um orçamento para o tema: ${selectedTheme.nome}`} target="_blank" style={{ flex: 2, background: '#25D366', color: 'white', padding: '18px', borderRadius: '12px', fontWeight: 'bold', textDecoration: 'none', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '10px' }}>
                        <i className="fab fa-whatsapp"></i> Reservar agora no WhatsApp
                      </a>
                    </div>
                  </div>
                </section>
              </motion.div>
            )}
          </AnimatePresence>

          {/* FAQ e Crônicas mantidos abaixo */}
          <section className="ayla-faq">
            <h3 style={{ textAlign: 'center', fontFamily: 'Montserrat', fontSize: '2rem' }}>Perguntas Frequentes</h3>
            <details className="faq-item"><summary style={{ padding: '15px', fontWeight: 'bold', cursor: 'pointer' }}>Qual o prazo de reserva?</summary><p style={{ padding: '15px', color: '#4A5568' }}>Mínimo de 15 dias para garantir a perfeição.</p></details>
          </section>

          {/* FORMULÁRIO DE ORÇAMENTO OFICIAL - Capítulo 8 */}
          <section className="ayla-budget-form">
            <h2>Solicite seu Orçamento Mágico</h2>
            <p className="form-subtitle">Preencha os detalhes e nossa fada madrinha entrará em contato!</p>

            <form action="https://app.forminit.com/f/p0mbtd6r1jg" method="POST">
              <div className="form-group">
                <label htmlFor="nome">Nome Completo</label>
                <input type="text" id="nome" name="nome" required placeholder="Ex: Maria Silva" />
              </div>

              <div className="form-group">
                <label htmlFor="whatsapp">WhatsApp</label>
                <input type="tel" id="whatsapp" name="whatsapp" placeholder="(00) 00000-0000" />
              </div>

              <div className="form-group">
                <label htmlFor="tema">Qual o tema do sonho?</label>
                <select id="tema" name="tema">
                  <option value="Aventura Pirata">Aventura Pirata</option>
                  <option value="Princesas">Princesas</option>
                  <option value="Safari">Safari</option>
                  <option value="Mimos da Ayla (Premium)">Mimos da Ayla (Premium)</option>
                  <option value="Astronauta">Astronauta</option>
                  <option value="Jardim Encantado">Jardim Encantado</option>
                </select>
              </div>

              <div className="form-group">
                <label htmlFor="data">Data da Celebração</label>
                <input type="date" id="data" name="data" />
              </div>

              <div className="form-group">
                <label htmlFor="mensagem">Detalhes Adicionais (Opcional)</label>
                <textarea id="mensagem" name="mensagem" rows={4} placeholder="Conte-nos sobre o local, cores favoritas ou pedidos especiais..."></textarea>
              </div>

              <input type="hidden" name="_gotcha" style={{ display: 'none' }} />

              <button type="submit" className="btn-submit">
                Enviar Pedido de Orçamento
              </button>
            </form>
          </section>
        </main>
      </div>

      <footer>
        <div className="social-links">
          <a href="https://www.instagram.com/mimosdaayla._/" target="_blank" rel="noopener noreferrer"><i className="fab fa-instagram"></i></a>
          <a href="https://www.facebook.com/arlaneaguiardasilva.silva" target="_blank" rel="noopener noreferrer"><i className="fab fa-facebook"></i></a>
          <a href="https://wa.me/5592981678442" target="_blank" rel="noopener noreferrer"><i className="fab fa-whatsapp"></i></a>
        </div>
        <p style={{ margin: '20px 0' }}>Busca inspiração? Veja nosso <a href="#" style={{ color: '#FF69B4', fontWeight: 'bold' }}>Pinterest</a></p>
        <p>&copy; 2026 Mimos da Ayla. Todos os direitos reservados.</p>
      </footer>
    </div>
  );
}
