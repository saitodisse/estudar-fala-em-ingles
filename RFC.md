# Solicitação de Comentários (RFC): Arquitetura do FluencyLoop

## 1. Introdução
Este documento RFC (Request for Comments) descreve a atual arquitetura técnica do FluencyLoop, um aplicativo de treinamento conversacional de inglês com inteligência artificial.

## 2. Estratégia Atual
- **Frontend**: Next.js App Router fornecendo a estrutura de layouts. Tailwind CSS para a interface do usuário (UI).
- **Gerenciamento de Estado**: Hooks padrão do React (`useState`, `useEffect`, `useRef`) combinados com renderização condicional para sessões de bate-papo em janela modal sobre o painel de controle (dashboard).
- **Geração por IA**: Utilização do modelo `gemini-2.5-flash` através do SDK `@google/genai`, oferecendo bate-papos rápidos e com capacidade de streaming. O objeto da sessão encapsula as instruções do sistema para cada tipo de sessão (Aquecimento vs. Guiada vs. Revisão).
- **Entrada de Voz**: Web Speech API (`SpeechRecognition` / `webkitSpeechRecognition`).

## 3. Problemas em Aberto e Trade-offs
### Limitações da Entrada de Voz
*Abordagem Atual:* Web Speech API.
*Trade-off:* Gratuita e com latência zero, mas o suporte nos navegadores é um tanto fragmentado (ótimo no Chrome, limitado em outros). A precisão varia com sotaques muito fortes.
*Alternativa:* Integrar uma API de conversão de fala em texto robusta e baseada em servidor (por exemplo, Whisper, Deepgram). Isso exigiria infraestrutura de servidor e aumentaria os custos. O plano é manter a Web Speech API para o MVP (Produto Mínimo Viável).

### Segurança da API
*Abordagem Atual:* Instanciação do Cliente de IA Gemini no lado do cliente usando `NEXT_PUBLIC_GEMINI_API_KEY`.
*Trade-off:* A chave da API fica exposta no navegador. É aceitável para uso pessoal, protótipos ou no ambiente de visualização do AI Studio.
*Alternativa ou Migração Futura:* Mover as interações com o Gemini para Rotas de API do Next.js (`/api/chat`) e proteger a chave `GEMINI_API_KEY` rodando no lado do servidor.

### Persistência de Dados
*Abordagem Atual:* Rastreamento de estado em memória para metas, tempo e histórico de conversas. Os dados são redefinidos ao recarregar a página.
*Futuro:* Integrar o Firebase ou Firestore (através da ferramenta `set_up_firebase`) para persistir as sequências diárias (streaks), histórico de bate-papo e o "Banco de Vocabulário" entre as diferentes sessões de uso.

## 4. Próximos Passos
- Finalizar o layout e garantir que todos os modos de bate-papo funcionem conforme o esperado.
- Analisar o feedback dos usuários para ver se o modo "Ditado" capta com precisão as nuances específicas de aprendizes de inglês (ESL).
- Planejar a fase 2: Integração com banco de dados e conversão de texto em fala (TTS - Text-to-Speech), para que a IA possa responder fisicamente em áudio.
