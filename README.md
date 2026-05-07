# FluencyLoop

O FluencyLoop é um aplicativo de aprendizado diário de inglês com foco em fluência conversacional, voltado principalmente para profissionais que desejam destravar a fala em sessões curtas e focadas.

## Estrutura do Projeto
- **Framework**: Next.js 15 (App Router)
- **Estilização**: Tailwind CSS v4 (usando um tema personalizado "Tons Naturais" / "Natural Tones")
- **Integração com IA**: Gemini 2.5 Flash via `@google/genai`
- **Fala (Speech)**: Web Speech API para digitação por voz (ditado) nativa do navegador

## O Método
O aplicativo segue uma rotina diária comprovada de 3 blocos para maximizar o tempo de fala sem exaustão:
1. **Aquecimento Oral (10-15m)**: Destravar a boca. Fale livremente sobre o seu dia.
2. **Conversa Guiada (20-30m)**: Simulação de cenários específicos (reuniões diárias profissionais, café casual, entrevistas técnicas).
3. **Revisão Diária (10-20m)**: Corrigir apenas os erros mais recorrentes para refinar o uso real do idioma.

## Configuração
Certifique-se de ter sua chave `NEXT_PUBLIC_GEMINI_API_KEY` configurada no arquivo `.env` (ou através do ambiente de visualização do AI Studio).

```bash
npm install
npm run dev
```
