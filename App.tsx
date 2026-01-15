
import React, { useState, useEffect } from 'react';
import { ProjectSection } from './types';
import { COLORS, BRAND_INFO } from './constants';
import { SectionWrapper } from './components/SectionWrapper';
import { generateBrandingImage, generateBrandingAdvice } from './services/geminiService';

const App: React.FC = () => {
  const [activeSection, setActiveSection] = useState<ProjectSection>(ProjectSection.BRIEFING);
  const [moodboardImages, setMoodboardImages] = useState<string[]>([]);
  const [logoSketches, setLogoSketches] = useState<string[]>([]);
  const [illustrationAssets, setIllustrationAssets] = useState<{mascot?: string, icons: string[], mockups: string[]}>({
    icons: [],
    mockups: []
  });
  const [loading, setLoading] = useState(false);
  const [advice, setAdvice] = useState<string>('');

  const generateAssets = async () => {
    setLoading(true);
    
    // Prompts optimized for the specific identity
    const mbPrompts = [
      "Luanda street art and graffiti vibe, vibrant urban style, Angolan neighborhood aesthetic",
      "Gourmet beef burger with melted cheese and local ingredients, artistic food photography, moody lighting",
      "Craft beer in a rustic ceramic mug, tavern atmosphere, golden amber liquid"
    ];

    const logoPrompts = [
      "Minimalist logo for 'Canecas da Banda', a beer mug merging with a musical guitar headstock, black and gold, vector style",
      "Vintage badge logo for an Angolan burger bar, circular frame, 'CANECAS DA BANDA' typography, rustic texture",
      "Modern typographic logo, bold sans-serif, 'BANDA' in graffiti style, red and charcoal background"
    ];

    const illustrationPrompts = {
      mascot: "Friendly cartoon mascot for 'Canecas da Banda', a cool ceramic beer mug wearing sunglasses and holding a burger, vibrant flat illustration style, Luanda urban vibe",
      icons: "Set of 4 minimalist icons for a bar menu: a burger, a beer mug, a musical note, and a location pin. Flat vector style, yellow and black color palette",
      mockups: [
        "Professional mockup of a burger bar menu on a wooden table, featuring 'Canecas da Banda' logo and yellow/black brand colors",
        "Mockup of a black staff t-shirt with 'Canecas da Banda' logo printed on the chest, realistic fabric texture",
        "Outdoor sign mockup for a bar in Luanda, 'Canecas da Banda' branding with neon accents at sunset"
      ]
    };

    try {
      const mbResults = await Promise.all(mbPrompts.map(p => generateBrandingImage(p)));
      const logoResults = await Promise.all(logoPrompts.map(p => generateBrandingImage(p)));
      
      const mascotResult = await generateBrandingImage(illustrationPrompts.mascot);
      const iconsResult = await generateBrandingImage(illustrationPrompts.icons);
      const mockupResults = await Promise.all(illustrationPrompts.mockups.map(p => generateBrandingImage(p)));

      setMoodboardImages(mbResults.filter((img): img is string => img !== null));
      setLogoSketches(logoResults.filter((img): img is string => img !== null));
      setIllustrationAssets({
        mascot: mascotResult || undefined,
        icons: iconsResult ? [iconsResult] : [],
        mockups: mockupResults.filter((img): img is string => img !== null)
      });
      
      const adviceText = await generateBrandingAdvice("Integração de ilustrações e mascotes para aumentar o engajamento de jovens em Luanda");
      setAdvice(adviceText || '');
    } catch (e) {
      console.error(e);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    generateAssets();
  }, []);

  return (
    <div className="min-h-screen flex flex-col">
      {/* Header / Hero */}
      <header className="h-[60vh] flex flex-col items-center justify-center text-center px-6 relative overflow-hidden bg-[url('https://images.unsplash.com/photo-1550966841-3ee3228c2e6f?q=80&w=2070&auto=format&fit=crop')] bg-cover bg-center">
        <div className="absolute inset-0 bg-zinc-950/85"></div>
        <div className="relative z-10 space-y-4">
          <div className="inline-block bg-yellow-500 text-black px-4 py-1 font-bold text-xs uppercase tracking-widest mb-4">
            Projeto Final de Curso (TFC) - Design & Ilustração
          </div>
          <h1 className="text-6xl md:text-9xl font-brand text-white leading-none tracking-tighter">
            CANECAS<br/><span className="text-yellow-500">DA BANDA</span>
          </h1>
          <p className="text-xl md:text-2xl text-zinc-300 font-light max-w-2xl mx-auto uppercase tracking-wide">
            {BRAND_INFO.tagline}
          </p>
          <div className="pt-8 space-y-2">
            <p className="text-sm text-zinc-500 uppercase tracking-widest">{BRAND_INFO.location}</p>
            <div className="flex justify-center gap-6 text-zinc-400 text-xs font-bold uppercase tracking-tighter">
              <span>{BRAND_INFO.phone}</span>
              <span>{BRAND_INFO.email}</span>
            </div>
          </div>
        </div>
      </header>

      {/* Navigation */}
      <nav className="sticky top-0 z-50 bg-zinc-950/95 backdrop-blur-md border-y border-zinc-800 overflow-x-auto">
        <div className="max-w-7xl mx-auto flex whitespace-nowrap px-4">
          {[
            { id: ProjectSection.BRIEFING, label: '01. Briefing' },
            { id: ProjectSection.MOODBOARD, label: '02. Moodboard' },
            { id: ProjectSection.LOGO_DRAFTS, label: '03. Logotipo' },
            { id: ProjectSection.STYLE_GUIDE, label: '04. Guia de Estilo' },
            { id: ProjectSection.ILLUSTRATION, label: '05. Ilustração & Mockups' },
            { id: ProjectSection.AI_GENERATOR, label: '06. Estratégia IA' }
          ].map(tab => (
            <button
              key={tab.id}
              onClick={() => setActiveSection(tab.id)}
              className={`px-6 py-4 text-xs uppercase font-bold tracking-widest transition-colors ${
                activeSection === tab.id ? 'text-yellow-500 border-b-2 border-yellow-500' : 'text-zinc-500 hover:text-zinc-300'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>
      </nav>

      {/* Main Content */}
      <main className="flex-grow pb-20">
        {activeSection === ProjectSection.BRIEFING && (
          <SectionWrapper title="Briefing Estratégico" subtitle="Definindo a alma do negócio para o mercado de Luanda.">
            <div className="grid md:grid-cols-2 gap-12 mt-8">
              <div className="space-y-6">
                <div>
                  <h3 className="text-yellow-500 font-bold uppercase text-sm tracking-widest mb-2">Conceito</h3>
                  <p className="text-zinc-300 leading-relaxed">
                    "Canecas da Banda" não é apenas um bar; é um ponto de encontro cultural que celebra a musicalidade angolana (a banda) e a tradição de partilhar uma bebida gelada (as canecas). Localizado no coração de Viana, o espaço une o rústico ao urbano.
                  </p>
                </div>
                <div>
                  <h3 className="text-yellow-500 font-bold uppercase text-sm tracking-widest mb-2">Público-Alvo</h3>
                  <p className="text-zinc-300 leading-relaxed">{BRAND_INFO.audience}</p>
                </div>
                <div>
                  <h3 className="text-yellow-500 font-bold uppercase text-sm tracking-widest mb-2">Valores Nucleares</h3>
                  <ul className="grid grid-cols-2 gap-4">
                    {BRAND_INFO.values.map(v => (
                      <li key={v} className="bg-zinc-900 p-3 border-l-2 border-yellow-500 text-sm text-zinc-100 uppercase tracking-tighter">
                        {v}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
              <div className="glass-card p-8 rounded-lg flex items-center justify-center text-center">
                <div>
                  <h4 className="font-accent text-5xl text-yellow-500 mb-4 opacity-50 italic">"Sabor, Ritmo e Luanda"</h4>
                  <p className="text-zinc-400 italic">Essência sintetizada da marca</p>
                </div>
              </div>
            </div>
          </SectionWrapper>
        )}

        {activeSection === ProjectSection.MOODBOARD && (
          <SectionWrapper title="Moodboard Visual" subtitle="Inspirações estéticas que guiam a criação visual.">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-8">
              {loading ? (
                Array(3).fill(0).map((_, i) => (
                  <div key={i} className="aspect-video bg-zinc-900 animate-pulse rounded-lg"></div>
                ))
              ) : (
                moodboardImages.map((img, idx) => (
                  <div key={idx} className="group relative overflow-hidden rounded-lg aspect-video shadow-2xl">
                    <img src={img} alt={`Moodboard ${idx}`} className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110" />
                    <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                      <span className="text-xs font-bold uppercase tracking-widest bg-yellow-500 text-black px-3 py-1">Referência {idx + 1}</span>
                    </div>
                  </div>
                ))
              )}
            </div>
          </SectionWrapper>
        )}

        {activeSection === ProjectSection.LOGO_DRAFTS && (
          <SectionWrapper title="Rascunhos de Logotipo" subtitle="Exploração de conceitos visuais para a identidade principal.">
            <div className="grid md:grid-cols-3 gap-8 mt-8">
              {loading ? (
                Array(3).fill(0).map((_, i) => (
                  <div key={i} className="aspect-square bg-zinc-900 animate-pulse rounded-lg"></div>
                ))
              ) : (
                logoSketches.map((img, idx) => (
                  <div key={idx} className="space-y-4">
                    <div className="bg-white p-4 rounded-lg shadow-inner flex items-center justify-center">
                       <img src={img} alt={`Logo Concept ${idx}`} className="w-full rounded" />
                    </div>
                    <div className="px-2">
                      <h4 className="text-yellow-500 font-bold uppercase text-xs mb-1">Conceito {idx + 1}</h4>
                      <p className="text-zinc-400 text-xs">
                        {idx === 0 && "Fusão musical: A caneca como corpo de um instrumento."}
                        {idx === 1 && "Brasão Tradicional: Foco na robustez e longevidade do sabor."}
                        {idx === 2 && "Tipografia Urbana: Estilo spray/stencil focado na 'Banda'."}
                      </p>
                    </div>
                  </div>
                ))
              )}
            </div>
          </SectionWrapper>
        )}

        {activeSection === ProjectSection.STYLE_GUIDE && (
          <SectionWrapper title="Mini-Guia de Estilo" subtitle="Regras fundamentais para consistência visual.">
            <div className="space-y-12 mt-8">
              <div>
                <h3 className="text-zinc-500 uppercase text-xs font-bold tracking-[0.2em] mb-6">01. Paleta de Cores</h3>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                  {COLORS.map(color => (
                    <div key={color.hex} className="group cursor-pointer">
                      <div className={`h-32 w-full ${color.variable} rounded-t-lg transition-transform group-hover:-translate-y-2`}></div>
                      <div className="bg-zinc-900 p-3 rounded-b-lg border border-zinc-800">
                        <p className="text-white font-bold text-xs uppercase">{color.name}</p>
                        <p className="text-zinc-400 text-[10px] mt-2 leading-tight">{color.description}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
              <div>
                <h3 className="text-zinc-500 uppercase text-xs font-bold tracking-[0.2em] mb-6">02. Tipografia</h3>
                <div className="grid md:grid-cols-2 gap-8">
                  <div className="bg-zinc-900 p-8 rounded-lg border border-zinc-800">
                    <p className="text-zinc-500 text-[10px] uppercase font-bold mb-4">Primária / Títulos</p>
                    <h4 className="font-brand text-5xl text-white mb-4">ARCHIVO BLACK</h4>
                  </div>
                  <div className="bg-zinc-900 p-8 rounded-lg border border-zinc-800">
                    <p className="text-zinc-500 text-[10px] uppercase font-bold mb-4">Secundária / Corpo</p>
                    <h4 className="font-sans text-4xl text-white mb-4">Inter Regular</h4>
                  </div>
                </div>
              </div>
            </div>
          </SectionWrapper>
        )}

        {activeSection === ProjectSection.ILLUSTRATION && (
          <SectionWrapper title="Ilustração e Narrativa Visual" subtitle="Elementos que dão vida e personalidade única à marca.">
            <div className="space-y-12 mt-8">
              {/* Mascot and Icons Grid */}
              <div className="grid md:grid-cols-3 gap-8">
                <div className="md:col-span-2 space-y-6">
                  <div className="bg-zinc-900/50 border border-zinc-800 p-6 rounded-xl">
                    <h3 className="text-yellow-500 font-bold uppercase text-xs tracking-widest mb-4">Personagem / Mascote</h3>
                    <div className="aspect-video relative overflow-hidden rounded-lg bg-zinc-800">
                      {loading ? (
                        <div className="absolute inset-0 animate-pulse bg-zinc-800"></div>
                      ) : (
                        <img src={illustrationAssets.mascot} alt="Mascot" className="w-full h-full object-contain" />
                      )}
                    </div>
                    <p className="mt-4 text-zinc-400 text-sm italic">O mascote representa a descontração e a hospitalidade do bar, conectando a bebida artesanal com o espírito festivo da "banda".</p>
                  </div>
                </div>
                
                <div className="space-y-6">
                  <div className="bg-zinc-900/50 border border-zinc-800 p-6 rounded-xl h-full">
                    <h3 className="text-yellow-500 font-bold uppercase text-xs tracking-widest mb-4">Conjunto de Ícones</h3>
                    <div className="aspect-square relative overflow-hidden rounded-lg bg-white p-4">
                      {loading ? (
                        <div className="absolute inset-0 animate-pulse bg-zinc-200"></div>
                      ) : (
                        <img src={illustrationAssets.icons[0]} alt="Icons" className="w-full h-full object-contain" />
                      )}
                    </div>
                    <p className="mt-4 text-zinc-400 text-sm">Ícones geométricos desenhados para menus digitais e sinalização interna.</p>
                  </div>
                </div>
              </div>

              {/* Mockups Section */}
              <div>
                <h3 className="text-zinc-500 uppercase text-xs font-bold tracking-[0.2em] mb-6">Aplicações e Mockups (Preview Final)</h3>
                <div className="grid md:grid-cols-3 gap-6">
                  {loading ? (
                    Array(3).fill(0).map((_, i) => <div key={i} className="aspect-square bg-zinc-900 animate-pulse rounded-lg"></div>)
                  ) : (
                    illustrationAssets.mockups.map((img, idx) => (
                      <div key={idx} className="group relative rounded-xl overflow-hidden border border-zinc-800">
                        <img src={img} alt={`Mockup ${idx}`} className="w-full h-full object-cover aspect-square grayscale hover:grayscale-0 transition-all duration-700" />
                        <div className="absolute bottom-0 left-0 right-0 p-4 bg-zinc-950/90 border-t border-zinc-800 transform translate-y-full group-hover:translate-y-0 transition-transform">
                          <p className="text-[10px] text-yellow-500 font-bold uppercase tracking-widest">
                            {idx === 0 && "Mockup: Menu de Mesa"}
                            {idx === 1 && "Mockup: Uniforme Staff"}
                            {idx === 2 && "Mockup: Letreiro Fachada"}
                          </p>
                        </div>
                      </div>
                    ))
                  )}
                </div>
              </div>
            </div>
          </SectionWrapper>
        )}

        {activeSection === ProjectSection.AI_GENERATOR && (
          <SectionWrapper title="Assistente de Branding TFC" subtitle="Consultoria gerada por IA para fortalecer a base estratégica do projeto.">
            <div className="mt-8 glass-card p-8 rounded-xl border border-yellow-500/20">
              <div className="flex items-center gap-4 mb-6">
                <div className="w-12 h-12 bg-yellow-500 rounded-full flex items-center justify-center font-brand text-black">B</div>
                <div>
                  <h3 className="font-bold text-lg text-white">Consultor Banda-IA</h3>
                  <p className="text-zinc-400 text-xs">Focado na realidade de Viana, Luanda</p>
                </div>
              </div>
              <div className="prose prose-invert max-w-none">
                {loading ? (
                  <div className="space-y-3">
                    <div className="h-4 bg-zinc-800 rounded w-3/4 animate-pulse"></div>
                    <div className="h-4 bg-zinc-800 rounded w-1/2 animate-pulse"></div>
                  </div>
                ) : (
                  <div className="text-zinc-300 leading-relaxed whitespace-pre-line bg-zinc-900/30 p-4 rounded border border-zinc-800">
                    {advice || "Clique em 'Atualizar' para novas sugestões estratégicas."}
                  </div>
                )}
              </div>
              <div className="mt-8">
                <button 
                  onClick={generateAssets}
                  disabled={loading}
                  className="bg-yellow-500 hover:bg-yellow-400 text-black font-bold py-3 px-8 text-xs uppercase tracking-widest transition-all disabled:opacity-50"
                >
                  {loading ? 'Gerando Ativos...' : 'Regerar Elementos Visuais'}
                </button>
              </div>
            </div>
          </SectionWrapper>
        )}
      </main>

      {/* Footer */}
      <footer className="bg-zinc-900 py-16 px-6 border-t border-zinc-800 mt-auto">
        <div className="max-w-7xl mx-auto grid md:grid-cols-3 gap-12">
          <div className="space-y-4">
            <h2 className="font-brand text-3xl text-white tracking-tighter">CANECAS<span className="text-yellow-500">DA BANDA</span></h2>
            <p className="text-zinc-500 text-xs uppercase leading-loose tracking-widest">
              Desenvolvimento de identidade corporativa completa e projeto de ilustração estratégica para o Bairro KM14A, Viana.
            </p>
            <p className="text-zinc-600 text-[10px] uppercase font-bold">© 2024 Projeto Final de Curso</p>
          </div>
          
          <div>
            <p className="text-yellow-500 font-bold text-xs uppercase tracking-widest mb-6">Contactos e Redes</p>
            <div className="space-y-4">
              <div className="flex items-center gap-3 group">
                <div className="w-10 h-10 bg-zinc-800 group-hover:bg-yellow-500 transition-colors rounded-full flex items-center justify-center text-zinc-400 group-hover:text-black">
                  <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l2.28-2.28a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"></path></svg>
                </div>
                <span className="text-zinc-300 text-sm font-medium">{BRAND_INFO.phone}</span>
              </div>
              <div className="flex items-center gap-3 group">
                <div className="w-10 h-10 bg-zinc-800 group-hover:bg-yellow-500 transition-colors rounded-full flex items-center justify-center text-zinc-400 group-hover:text-black">
                  <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"></path><polyline points="22,6 12,13 2,6"></polyline></svg>
                </div>
                <a href={`mailto:${BRAND_INFO.email}`} className="text-zinc-300 text-sm hover:text-yellow-500 transition-colors">{BRAND_INFO.email}</a>
              </div>
              <div className="flex items-center gap-3 group">
                <div className="w-10 h-10 bg-green-600/10 group-hover:bg-green-600 transition-colors rounded-full flex items-center justify-center text-green-500 group-hover:text-white border border-green-600/20">
                  <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z"></path></svg>
                </div>
                <a href={`https://wa.me/244${BRAND_INFO.whatsapp}`} target="_blank" rel="noopener noreferrer" className="text-zinc-300 text-sm hover:text-green-500 transition-colors">WhatsApp: {BRAND_INFO.whatsapp}</a>
              </div>
            </div>
          </div>

          <div className="md:text-right">
            <p className="text-yellow-500 font-bold text-xs uppercase tracking-widest mb-6">Localização</p>
            <p className="text-zinc-300 text-sm mb-2">{BRAND_INFO.location}</p>
            <p className="text-zinc-500 text-xs italic">Km 14A, Viana - Luanda, Angola</p>
            <div className="mt-8 opacity-20 hover:opacity-100 transition-opacity">
               <img src={illustrationAssets.icons[0]} alt="Brand Icon" className="w-16 h-16 ml-auto invert" />
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default App;
