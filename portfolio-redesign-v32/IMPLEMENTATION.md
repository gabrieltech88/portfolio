# Implementação e aceite

## Antes de editar
A implementação V3.1 já está na branch `dev` local, segundo o relato do Codex. O ZIP anterior não representa necessariamente esse estado. Inspecione `git status`, `git diff`, `package.json`, componentes, temas e assets. Não descarte alterações nem execute pull/reset/checkout que possa sobrescrevê-las. Preserve stack React, TypeScript, Vite, CSS Modules, Embla e ThemeContext onde existentes; reutilize GSAP/@gsap/react já adicionados. Trabalhe na árvore de trabalho atual sem commit/push/deploy automático.

## Mapa orientativo (nomes do projeto original; confirme no atual)
Header/ThemeToggle/ThemeContext: preservar vidro/tema. Hero: composição, tipografia e fundo. SkillsCarousel/CardSkill/Skills: logos, Core Stack, Bento. Projects/Project: apresentação estática e descrições. Experiences/Experience: painel e timeline. Backgrounds/Degree/Course/CoursesModal: formação, certificações, cursos. Contact/Footer: acabamento. styles/variables.css e estilos globais: tokens e fontes. Não criar duplicação de componentes apenas para copiar o protótipo HTML.

## Critérios de conclusão
1. Visual comparável à V3.2.6 em dark e light (Hero, Skills, Projetos, Experiência, Formação, Contato); fontes reais carregadas e Orbitron sempre 400 nos títulos previstos.
2. Space Grotesk aplicada a descrição e botões da Hero, tags e nomes dos quatro cursos; título Formação complementar Orbitron. Nenhuma importação ou declaração de Inter restante. Confirmar estilo computado, não apenas variável CSS.
3. Cor #FF6B00 idêntica nos dois temas e nas categorias de projetos; fundos dinâmicos perceptíveis sem sacrificar leitura.
4. Header com Liquid Glass preservado; menu, indicador, tema persistente, fallback sem refração, teclado e foco.
5. Seis tecnologias fixas em destaque, 36 no carrossel, logos oficiais transparentes disponíveis, sem marcas inventadas. Bento mantém destaque Backend/IA.
6. RapidWiki e RLab usam capturas reais sanitizadas; IA.N usa captura real se fornecida ou estado neutro sem tela falsa. Não há nenhuma demo de execução ou simulação interativa nos projetos.
7. Painel Career Evolution sem porcentagem; cargos e datas preservados; logos acadêmicos autênticos onde disponíveis, Microsoft símbolo apenas, status de preparação e materiais indisponíveis honestamente sinalizados.
8. Quatro cursos em destaque e 29 na biblioteca existente, busca e filtros funcionais; links de contato reais; nenhuma label de protótipo publicada.
9. Sem overflow horizontal em mobile/tablet/desktop; reduced motion respeitado; animações não bloqueiam navegação. Reutilizar dependências; não adicionar testes automatizados desnecessários.
10. Executar `npm run build`, `npm run lint` se definido e `git diff --check`; inspeção visual focalizada no navegador, incluindo tipografia e fundos. Relatar o que não pôde validar. Não confundir compilação bem-sucedida com fidelidade visual.

## Entrega
Resumir alterações realizadas, arquivos relevantes, dependências novas (se houver), validações, discrepâncias e pendências de logos, imagem IA.N, materiais e data aproximada Nov/2026. Não alegar implementação de assets que não existam. Não publicar nem commitar sem pedido.
