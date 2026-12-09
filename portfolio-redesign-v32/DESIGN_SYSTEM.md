# Design System V3.2.6

## Cores
Token único `--accent: #FF6B00` e destaque principal `#FF6B00` em ambos os temas. Não escurecer o laranja do light para marrom ou substituir por outro matiz. Hover, tintas, opacidades e sombras podem variar; para textos pequenos, manter contraste mediante superfície/contorno/tamanho/peso ou usar texto neutro quando não for um destaque laranja exigido. Verificar legibilidade e acessibilidade sem alterar a cor da marca. Categorias de projeto explicitamente laranja.

Dark: base #08090B, superfícies #101216, elevação #191B20, texto #F1F2F4. Light: base #F2F1ED, superfícies #FAF9F7, elevação #FFFFFF, texto #17191D. Usar valores computados da referência para refinamentos de superfície e bordas. Gradientes localizados em tons quentes e azulados; evitar aparência de cinza plano ou branco puro uniforme. Fundos com profundidade perceptível nos dois temas; o efeito não deve dominar a leitura.

## Tipografia (regra final)
| Elemento | Família | Peso |
|---|---|---|
| Nome Gabriel Ramos, títulos de seção e cards técnicos, títulos dos projetos, títulos da experiência e formação, títulos das certificações | Orbitron | 400 |
| Core Stack e nomes do carrossel | Orbitron | 400 |
| Categorias dos projetos e labels editoriais de identidade | Orbitron | 400 |
| Formação complementar (título da seção) | Orbitron | 400 |
| Nomes dos cursos nos quatro cards em destaque e na biblioteca | Space Grotesk | 400 |
| Descrição da Hero, parágrafos e descrições | Space Grotesk | 400 |
| Botões/CTAs, navegação | Space Grotesk | 500 |
| Tags das habilidades e stack de projetos | Space Grotesk | 400–500 |
| Datas, metadados, inputs e informações auxiliares | Space Grotesk | 400–500 |
| Trechos ilustrativos de código | Monoespaçada | regular |

Inter deve desaparecer das declarações/importações/fallbacks do site. Preferir hospedar Orbitron e Space Grotesk no próprio projeto quando os assets/licenças permitirem; caso contrário usar fonte externa com fallback explícito. Não aplicar Orbitron globalmente a todos os `h3` sem exceção para cursos. Revisar estilos computados, inclusive a Hero e os cards dos cursos. Preservar o tamanho/altura dos cards e adaptar quebras de linha naturalmente à nova fonte.

## Material, layout e acessibilidade
Vidro óptico exclusivo do header. Demais superfícies sólidas, com bordas discretas, iluminação localizada e espaço negativo. Preservar o efeito óptico funcional e fallback já implementados. Nenhum logo deve receber quadrado colorido artificial; preservar cores e proporções oficiais. Preferir SVG local. Para conceitos sem marca oficial, texto ou ícone semântico claramente não oficial. Não confundir ausência de fundo adicional com remover parte integrante de uma marca.

Responsividade: empilhamento natural em telas estreitas, sem corte de nome, cards ou navegação. Focus-visible, semântica, teclado, reduced motion. Manter tema persistente.
