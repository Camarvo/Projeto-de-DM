# Gerenciador de Hábitos Semanais

Aplicativo mobile para gerenciar hábitos semanais offline, desenvolvido com **Expo**, **React Native** e **TypeScript**.

## Tecnologias Utilizadas

- **Expo SDK 54** - Framework para desenvolvimento mobile
- **React Native 0.81** - Framework para aplicativos nativos
- **TypeScript 5.9** - Tipagem estática
- **Expo Router 6** - Roteamento baseado em arquivos
- **Zustand** - Gerenciamento de estado global
- **React Hook Form** - Gerenciamento de formulários
- **Zod** - Validação de schemas
- **Jest + Vitest** - Testes automatizados
- **AsyncStorage** - Persistência local de dados
- **NativeWind 4** - Estilização com Tailwind CSS

## Funcionalidades

O aplicativo permite gerenciar hábitos semanais de forma completa e offline:

- **Criar hábitos** com nome, frequência semanal (1-7x), meta e data de início
- **Listar todos os hábitos** cadastrados com informações resumidas
- **Visualizar detalhes** de cada hábito
- **Editar hábitos** existentes
- **Ativar/Desativar hábitos** para controlar quais estão ativos
- **Remover hábitos** que não são mais necessários
- **Validação completa** de dados com mensagens de erro claras
- **Persistência offline** usando AsyncStorage

## Estrutura do Projeto

```
app/
  (tabs)/
    index.tsx           # Tela de lista de hábitos
  habito/
    novo.tsx            # Formulário para criar/editar hábito
    [id].tsx            # Tela de detalhe do hábito
src/
  domain/
    habito.ts           # Tipo de domínio Habito
  validation/
    habitoSchema.ts     # Schema de validação Zod
  store/
    habitosStore.ts     # Store Zustand com ações CRUD
  components/
    HabitoItem.tsx      # Componente reutilizável para item da lista
__tests__/
  validation/
    habitoSchema.test.ts  # Testes de validação
  store/
    habitosStore.test.ts  # Testes da store
```

## Como Rodar o Aplicativo

### Pré-requisitos

- Node.js 18+ instalado
- pnpm instalado (ou npm/yarn)

### Instalação

```bash
# Instalar dependências
pnpm install
```

### Executar o App

```bash
# Iniciar o servidor de desenvolvimento
npx expo start
```

Após executar o comando, você verá opções para:
- Pressionar `a` para abrir no emulador Android
- Pressionar `i` para abrir no simulador iOS
- Escanear o QR code com o app Expo Go no seu dispositivo físico

## Como Rodar os Testes

```bash
# Executar todos os testes
npm run test
```

Os testes cobrem:
- **Validações**: nome vazio, nome com menos de 3 caracteres, frequência fora do intervalo 1-7, meta menor ou igual a zero
- **Fluxo completo da store**: criar hábito → editar → ativar/desativar → remover

## Fluxo Principal do Aplicativo

1. **Lista de Hábitos** (`app/(tabs)/index.tsx`)
   - Exibe todos os hábitos cadastrados
   - Mostra estado vazio quando não há hábitos
   - Permite simular erro para testar tratamento
   - Botão "Adicionar Hábito" navega para o formulário
   - Tocar em um item navega para a tela de detalhe

2. **Criar Hábito** (`app/habito/novo.tsx`)
   - Formulário com validação em tempo real
   - Campos: nome (mín. 3 caracteres), frequência semanal (1-7), meta (> 0)
   - Mensagens de erro claras para cada campo
   - Ao salvar, volta para a lista e o novo hábito aparece automaticamente

3. **Detalhe do Hábito** (`app/habito/[id].tsx`)
   - Exibe todos os campos do hábito
   - Botão "Editar" ativa modo de edição com formulário
   - Botão "Ativar/Desativar" alterna o status
   - Botão "Remover" exclui o hábito com confirmação
   - Todas as alterações refletem imediatamente na lista

## Validações Implementadas

O schema de validação Zod garante:

- **Nome**: obrigatório, mínimo 3 caracteres
- **Frequência Semanal**: número inteiro entre 1 e 7
- **Meta**: número maior que 0
- **Data de Início**: data válida
- **Ativo**: booleano, padrão `true`

## Estado Global

O aplicativo usa **Zustand** para gerenciar o estado global dos hábitos. A store (`src/store/habitosStore.ts`) contém:

- **Estado**: lista de hábitos, loading, erro
- **Ações**:
  - `loadHabitos()` - Carrega hábitos do AsyncStorage
  - `addHabito()` - Adiciona novo hábito
  - `updateHabito()` - Atualiza hábito existente
  - `toggleAtivo()` - Alterna status ativo/inativo
  - `removeHabito()` - Remove hábito
  - `getHabitoById()` - Busca hábito por ID

Todos os dados são persistidos automaticamente no **AsyncStorage** após cada operação.

## Observações Importantes

- **Aplicativo 100% offline**: não requer backend, APIs externas ou autenticação
- **Validação centralizada**: todas as regras estão no schema Zod
- **Fonte única de verdade**: estado gerenciado exclusivamente pela store Zustand
- **Testes automatizados**: garantem qualidade e confiabilidade do código
- **Navegação com Expo Router**: baseada em arquivos, sem configuração manual

## Licença

MIT
