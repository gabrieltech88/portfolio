# Movimento, profundidade e React Bits

Preservar a linguagem cinematográfica sem aparência artificial. GSAP e @gsap/react já foram instalados, segundo relato do Codex; verificar package.json real. Usar ScrollTrigger, cleanup e escopo por componente. Preferir CSS para hover/transições simples; não adicionar Motion, Three.js ou outra biblioteca sem benefício concreto.

## Requisitos
- Hero: revelação tipográfica por máscara, foto entra em plano próprio, texto e botões em sequência. Abertura curta (~1,5–1,7 s), sem bloquear navegação. Balão discreto, sem flutuação incessante.
- Backgrounds: iluminação ambiente dinâmica e malha técnica, inspiradas no React Bits; explorar alternativas reais de componentes de background e texto e adaptar a intensidade. Na Hero, luz quente e fria localizada; Skills com malha visível e gradiente; projetos com luz localizada; contato com gradiente cinematográfico. Não reduzir o light a um fundo sólido sem contraste. Não criar partículas, órbitas, robôs ou efeitos neon genéricos.
- Header: conservar refração dinâmica e fallback existentes; indicador de seção ativa e compactação. Não substituir o vidro aprovado por blur convencional quando houver suporte à refração.
- Core Stack e Bento: stagger breve de entrada; efeitos ambientais discretos de componentes técnicos. Carrossel com pausa, arrasto, teclado e movimento reduzido.
- Projetos: apresentação de imagem em perspectiva, máscara de revelação, parallax suave ou iluminação. Consultar React Bits para efeitos apropriados de apresentação. A captura deve ficar estática em si; não animar execução interna, não oferecer interação/demos. Não depender de hover para ler conteúdo.
- Experiência: revelação suave da timeline e dos marcos do painel lateral. Formação/certificações/cursos: entrada discreta e estados de foco/hover. Contato: revelação tipográfica e ambiente gradual.

## Engenharia
Limitar custo de renderização; usar transforms/opacity, evitar recálculo contínuo de layout e limpar listeners/observers/timelines. Respeitar prefers-reduced-motion, fornecer conteúdo legível imediatamente sem JS de animação, manter carrossel pausável. Validar ambos os temas e mobile. Referência de aparência: HTML V3.2.6 e imagens anexadas; não impor uma lista de bibliotecas. Se React Bits não for adotado em algum efeito, explicar a alternativa equivalente, não abandonar a profundidade visual.
