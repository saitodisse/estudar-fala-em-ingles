# FluencyLoop - Instruções do Agente

Ao contribuir para este projeto, siga as diretrizes abaixo:

## Design e Estética da Interface (UI)
- **Tema**: "Tons Naturais" (Natural Tones). Este projeto utiliza uma paleta de cores específica (`#FAF9F6` para o fundo, `#283618` para o texto, `#F5F2EA` para os cartões, `#606C38` para os destaques principais, `#E6E2D3` para as bordas, `#BC6C25` para os realces).
- **Tipografia**: `Playfair Display` para títulos com serifa, `Inter` para textos gerais sem serifa, e `JetBrains Mono` para etiquetas, estatísticas e pequenos rótulos.
- Não utilize bibliotecas de UI genéricas ou as cores padrão do Tailwind caso elas conflitem com essa estética. Mantenha a sensação premium, relaxante e orgânica proporcionada pelo tema de Tons Naturais.

## Arquitetura
- É um aplicativo Next.js 15 usando o App Router.
- **Focado no Lado do Cliente (Client-Side)**: Como o aplicativo depende da Web Speech API do navegador para o ditado por voz, as sessões de bate-papo (`FluencyApp.tsx` e `SessionModal`) operam principalmente como componentes do cliente.
- O SDK do Gemini (`@google/genai`) é inicializado no cliente usando `NEXT_PUBLIC_GEMINI_API_KEY`. (Se migrarmos para um ambiente de produção totalmente público, precisaremos mover isso para as Server Actions, mas mantenha no lado do cliente para o atual ciclo de visualização/protótipo).

## Lógica Comportamental
- Foco na filosofia de "70% de fala, 15% de escuta, 10% de vocabulário, 5% de gramática".
- Os prompts para a IA devem refletir um estilo de treinamento (coaching) que corrige APENAS os erros mais importantes para preservar o fluxo da conversa e construir a confiança do usuário.
