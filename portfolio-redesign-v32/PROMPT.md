# Prompt principal — implementação V3.2.6

Leia integralmente os documentos desta pasta e abra `references/portfolio-v3-2-6.html` nos dois temas antes de editar. Inspecione o código e o git diff da branch `dev` local, incluindo mudanças ainda não commitadas da V3.1. Implemente o refinamento V3.2.6 no código existente, não em uma página paralela nem em um iframe do HTML. Preserve o que já está correto.

## Resultado esperado
Reproduza a composição aprovada, incluindo proporções, espaçamentos, tipografia, paleta e profundidade. A identidade é Cinematic Engineering: referências Apple (apresentação editorial), Linear (interfaces em perspectiva e iluminação) e Vercel (cards técnicos). Use as imagens de referência anexadas. Evite estética genérica de IA, excesso de ornamentos e animações gratuitas.

## Requisitos inegociáveis
- Orbitron 400 nos títulos e elementos de identidade; Space Grotesk em TODOS os locais que antes usavam Inter. Aplicar explicitamente Space Grotesk 400 na descrição da Hero e 500 nos CTAs. Nomes dos quatro cursos em destaque: Space Grotesk 400, não Orbitron. Cabeçalho “Formação complementar” permanece Orbitron 400.
- O laranja principal é exatamente #FF6B00 nos dois temas, inclusive categorias dos projetos. Dark próximo do preto; light off-white quente, conforme referência. Fundos dinâmicos perceptíveis, mas elegantes, inclusive no light.
- Preserve Liquid Glass apenas no header, com refração real já existente e fallback. Hero editorial V3.2.6 com foto original e balão.
- Core Stack em destaque, seis tecnologias fixas. Carrossel com 36 tecnologias, logos originais sem fundos adicionados e nomes Orbitron. Tags dentro de habilidades e projetos em Space Grotesk.
- Bento Grid com destaque Backend e AI Engineering, representação técnica e profundidade, sem interação de demonstração.
- Projetos RapidWiki, RLab, IA.N: capturas reais estáticas com tratamento de apresentação, textos de necessidade, problema e solução. Remova demos, simulações, controles e animações de execução. Não invente tela para IA.N.
- Experiência: painel Career Evolution no lugar do progresso percentual, timeline com cargos reais, sem Barista. Formação: logotipos oficiais das quatro instituições quando disponíveis. Certificações: símbolo de quatro quadrados Microsoft, status em preparação, sem download fictício. Preserve biblioteca de 29 cursos com busca/filtros e quatro destaques.
- Explore os componentes pertinentes de React Bits, em particular efeitos de apresentação de imagens, iluminação/backgrounds e revelação tipográfica, consultando a documentação real e adaptando ao projeto. Use GSAP/ScrollTrigger já existentes quando suficientes. Não instalar bibliotecas redundantes só por estética.

Execute as mudanças em código. Não se limite a um plano. Não redefina a direção artística. Faça apenas validações focadas (build, lint, diff e inspeção visual/interações essenciais). Não crie uma suíte de testes automatizados para esta tarefa. Preserve mudanças locais, não faça reset, stash destrutivo, commit, push, merge ou deploy sem autorização. Ao finalizar, informe arquivos alterados, decisões técnicas, validações realizadas, discrepâncias visuais e pendências reais. Consulte IMPLEMENTATION.md para os critérios de aceite.
