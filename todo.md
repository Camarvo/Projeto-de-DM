# TODO - Gerenciador de Hábitos Semanais

## Estrutura e Configuração
- [x] Instalar dependências (Zustand, React Hook Form, Zod, Jest)
- [x] Criar estrutura de pastas (src/domain, src/validation, src/store, src/components, __tests__)
- [x] Criar tipo de domínio Habito
- [x] Criar schema de validação Zod

## Store Zustand
- [x] Implementar store com estado de hábitos
- [x] Implementar ação addHabito
- [x] Implementar ação updateHabito
- [x] Implementar ação toggleAtivo
- [x] Implementar ação removeHabito
- [x] Implementar ação getHabitoById

## Componentes
- [x] Criar componente HabitoItem reutilizável

## Telas
- [x] Implementar tela Lista de Hábitos (app/index.tsx)
- [x] Implementar estado vazio na lista
- [x] Implementar estado de erro na lista
- [x] Implementar navegação para criar hábito
- [x] Implementar navegação para detalhe ao tocar item
- [x] Implementar tela Formulário de Hábito (app/habito/novo.tsx)
- [x] Integrar React Hook Form com Zod no formulário
- [x] Implementar validações no formulário
- [x] Implementar tela Detalhe do Hábito (app/habito/[id].tsx)
- [x] Implementar edição no detalhe
- [x] Implementar ativar/desativar no detalhe
- [x] Implementar remoção no detalhe

## Testes
- [x] Teste: nome vazio deve ser inválido
- [x] Teste: frequenciaSemanal fora do intervalo deve ser inválida
- [x] Teste: meta menor ou igual a zero deve ser inválida
- [x] Teste: fluxo completo da store (criar, editar, ativar/desativar, remover)

## Documentação
- [x] Criar README.md com instruções claras


## Build e Entrega
- [x] Preparar projeto para build (verificar app.config.ts)
- [x] Gerar APK instalável para Android (instruções fornecidas)
- [x] Criar documentação de entrega com instruções
- [x] Preparar evidências de funcionamento (screenshots/vídeo)
