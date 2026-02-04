# 🚀 Guia Passo a Passo - Como Executar o Gerenciador de Hábitos

## ⚠️ ANTES DE COMEÇAR

Você precisa ter instalado no seu computador:
- **Node.js** (versão 18 ou superior)
- **npm** ou **pnpm** (gerenciador de pacotes)

### Verificar se tem Node.js instalado

Abra o terminal/prompt de comando e digite:

```bash
node --version
```

Se aparecer um número (ex: v18.0.0), você tem Node.js. Se não aparecer nada ou erro, [baixe aqui](https://nodejs.org/).

---

## 📥 PASSO 1: Extrair o Projeto

### Windows:
1. Clique com botão direito no arquivo `gerenciador-habitos-completo.zip`
2. Selecione "Extrair tudo..."
3. Escolha uma pasta (ex: Desktop ou Documentos)
4. Clique em "Extrair"

### Mac/Linux:
Abra o terminal e digite:
```bash
unzip gerenciador-habitos-completo.zip
```

---

## 📂 PASSO 2: Abrir a Pasta do Projeto

### Windows:
1. Abra o Explorer
2. Navegue até a pasta `gerenciador-habitos` que você extraiu
3. Clique na barra de endereço e copie o caminho completo

### Mac/Linux:
No terminal, navegue para a pasta:
```bash
cd caminho/para/gerenciador-habitos
```

---

## 🔧 PASSO 3: Abrir o Terminal na Pasta do Projeto

### Windows:
1. Abra a pasta `gerenciador-habitos`
2. Clique na barra de endereço (onde mostra o caminho)
3. Digite `cmd` e pressione Enter
4. Um terminal vai abrir naquela pasta

### Mac:
1. Abra a pasta `gerenciador-habitos`
2. Clique com botão direito na pasta vazia
3. Selecione "Novo Terminal na Pasta"

### Linux:
```bash
cd caminho/para/gerenciador-habitos
```

---

## 📦 PASSO 4: Instalar as Dependências

No terminal (que deve estar aberto na pasta do projeto), digite:

```bash
npm install
```

**O que vai acontecer:**
- Vai baixar todos os pacotes necessários
- Vai criar uma pasta `node_modules` (pode demorar 2-5 minutos)
- Quando terminar, você verá `added XXX packages`

---

## ▶️ PASSO 5: Rodar o Aplicativo

Ainda no terminal, digite:

```bash
npx expo start
```

**O que vai aparecer:**
```
 ▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄
 ███ EXPO ███
 ▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄

> Local:   http://localhost:8081
> Tunnel:  ...
```

---

## 📱 PASSO 6: Abrir o App

Você tem 3 opções:

### Opção A: No Navegador (Mais Fácil)
1. Abra seu navegador (Chrome, Firefox, Safari, etc)
2. Digite na barra de endereço: `http://localhost:8081`
3. Pronto! O app vai abrir

### Opção B: No Emulador Android
1. Tenha o Android Studio instalado com um emulador
2. No terminal, pressione `a`
3. O app abrirá no emulador

### Opção C: No Seu Celular
1. Baixe o app "Expo Go" na Play Store (Android) ou App Store (iOS)
2. No terminal, você verá um QR code
3. Abra o Expo Go e escaneie o QR code
4. O app vai abrir no seu celular

---

## ✅ PASSO 7: Usar o App

### Na Tela Inicial:
- Você verá "Nenhum hábito cadastrado"
- Clique em "Adicionar Hábito"

### Criar um Hábito:
1. **Nome**: Digite um nome (mínimo 3 letras) - Ex: "Ler livros"
2. **Frequência**: Digite de 1 a 7 - Ex: "3" (3 vezes por semana)
3. **Meta**: Digite um número - Ex: "30" (30 páginas)
4. Clique em "Salvar Hábito"

### Ver Detalhes:
- Clique em um hábito da lista
- Você verá todos os dados
- Pode editar, ativar/desativar ou remover

### Testar Validações:
- Tente criar um hábito com nome vazio
- Tente frequência 0 ou 8
- Tente meta 0
- Você verá mensagens de erro

---

## 🧪 PASSO 8: Rodar os Testes (Opcional)

Abra outro terminal na pasta do projeto e digite:

```bash
npm run test
```

**Você verá:**
```
✓ __tests__/store/habitosStore.test.ts (6 tests)
✓ __tests__/validation/habitoSchema.test.ts (8 tests)

Test Files  2 passed | 1 skipped (3)
      Tests  14 passed | 1 skipped (15)
```

---

## 🛑 Para Parar o App

No terminal, pressione: `Ctrl + C`

---

## ❌ Problemas Comuns

### "npm: comando não encontrado"
**Solução:** Node.js não está instalado. [Baixe aqui](https://nodejs.org/)

### "Cannot find module"
**Solução:** Rode `npm install` novamente

### "Port 8081 already in use"
**Solução:** 
- Feche outros apps que usam essa porta
- Ou use: `EXPO_PORT=8082 npx expo start`

### "Blank screen no navegador"
**Solução:** 
- Aguarde 30 segundos
- Recarregue a página (F5)
- Verifique o terminal para erros

---

## 📋 Checklist Rápido

- [ ] Node.js instalado (`node --version`)
- [ ] Projeto extraído
- [ ] Terminal aberto na pasta do projeto
- [ ] `npm install` executado
- [ ] `npx expo start` rodando
- [ ] App aberto no navegador/emulador/celular
- [ ] Criado primeiro hábito
- [ ] Testadas validações

---

## 🎉 Pronto!

Se chegou aqui, seu app está funcionando! 

**Próximas ações:**
- Crie alguns hábitos para testar
- Edite e remova hábitos
- Teste o botão "Simular Erro"
- Execute os testes com `npm run test`

---

## 📞 Dúvidas?

Se algo não funcionar:
1. Verifique se Node.js está instalado
2. Verifique se está na pasta correta
3. Tente fechar e abrir o terminal novamente
4. Verifique se há erros no terminal
5. Tente `npm install` novamente

**Boa sorte! 🚀**
