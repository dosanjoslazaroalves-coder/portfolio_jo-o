# Portfólio Pessoal — João Araújo

Portfólio acadêmico e profissional de **João Araújo**, estudante do curso técnico em **Desenvolvimento de Sistemas** na **ETEC Dra. Maria Augusta Saraiva**.

## Referência Visual e Design System

A interface segue fielmente a linguagem visual, os tokens e os padrões de movimento do Design System de referência (`barbershop-landing-51-design-system`):

- **Paleta de cores**:
  - Preto principal (`--black`): `#0A0A0A`
  - Preto secundário (`--black-light`): `#141414`
  - Dourado principal (`--gold`): `#C8A97E`
  - Dourado escuro (`--gold-dark`): `#A8885E`
  - Branco principal (`--white`): `#FAFAF9`
  - Branco secundário (`--white-dim`): `#E8E6E1`
  - Cinza (`--gray-light`): `#999999`
- **Tipografia**:
  - `Bebas Neue` para títulos principais, numeração editorial, marca d'água e identidade tipográfica.
  - `Playfair Display` (itálico) para palavras de destaque e subtítulos editoriais.
  - `Inter` para textos, descrições e navegação.
- **Movimento**:
  - Curva principal `cubic-bezier(0.16, 1, 0.3, 1)` (`--ease-out-expo`).
  - Suporte completo a `prefers-reduced-motion: reduce`.

## Estrutura do Projeto

```text
portfolio_joao/
├── index.html                            # Estrutura semântica HTML5
├── css/
│   └── style.css                         # Design tokens, layout editorial, animações e responsividade
├── js/
│   └── main.js                           # Menu mobile, navbar scroll, IntersectionObserver, parallax e ano automático
├── assets/
│   └── images/
│       ├── joao-araujo.jpeg              # Fotografia profissional da Hero Section
│       ├── projeto-pet-shop.png          # Captura real da interface Pet Shop (Amigo Fiel)
│       └── projeto-renato-nascimento.png # Captura real da interface Portfólio Renato Nascimento
├── vercel.json                           # Configuração para publicação estática na Vercel
├── .gitignore                            # Exclusão de arquivos temporários e referências locais
└── README.md
```

## Seções Implementadas

1. **Navegação superior (`#nav`)**: fixa, responsiva e com efeito translúcido (`backdrop-filter: blur(20px)`) após rolagem, ligando `Início`, `Sobre mim`, `Projetos`, `Formação` e `Contato`.
2. **Hero Section (`#inicio`)**: apresentação dividida com tipografia editorial à esquerda e fotografia profissional à direita com degradê suave nas bordas.
3. **Faixa tipográfica animada (Marquee)**: movimento horizontal contínuo com separadores dourados.
4. **01 — Trajetória Acadêmica (`#sobre`)**: relato sobre a entrada na ETEC, marca-d'água `ETEC` ao fundo e os três pilares (*Conhecimento*, *Desenvolvimento* e *Oportunidades*).
5. **02 — Meus Projetos (`#projetos`)**: composição editorial alternada com capturas de tela reais, numeração `01` e `02`, molduras douradas, parallax discreto, destaques e botões *"Explorar projeto"* em nova aba:
   - **01 — Pet Shop** (`https://joao77999.github.io/pet-shop/`)
   - **02 — Portfólio Renato Nascimento** (`https://renatonascimento.com.br/`)
6. **03 — Formação Acadêmica (`#formacao`)**: instituição, curso, ocupação e status atual (*Em andamento*).
7. **04 — Contato (`#contato`)**: seção *"VAMOS Conversar?"* com botões interativos para **Enviar e-mail** (`mailto:joaoaraujonascimento27@gmail.com`) e **Entrar em contato pelo WhatsApp** (`https://wa.me/5511933302985`), além de painel com nome, e-mail e telefone.
8. **Rodapé**: marca tipográfica, links diretos para e-mail e WhatsApp, navegação, aviso de direitos reservados com ano automático e botão *"Voltar ao topo"*.

## Publicação na Vercel (Site Estático)

O projeto está pronto para importação direta na Vercel com as seguintes configurações:

- **Framework Preset**: `Other`
- **Root Directory**: `./` (diretório que contém `index.html`)
- **Branch**: `main`
- **Build Command**: *(vazio)*
- **Output Directory**: `.` (diretório que contém `index.html`)
