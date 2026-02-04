# 📱 Gerar APK com Android Studio - Guia Completo

## ✅ Pré-requisitos

Você precisa ter instalado:

1. **Android Studio** (versão recente)
   - Download: https://developer.android.com/studio
   - Instale com as opções padrão

2. **Java JDK 11+**
   - Download: https://www.oracle.com/java/technologies/downloads/
   - Escolha "Java SE 11 LTS" ou mais recente

### Verificar Instalação

Abra o terminal e digite:

```bash
java -version
```

Deve aparecer algo como:
```
openjdk version "11.0.28"
```

Se não aparecer, instale Java.

---

## 🚀 Passo 1: Preparar o Projeto

Abra o terminal na pasta do projeto:

```bash
cd caminho/para/gerenciador-habitos
```

Execute o comando para gerar os arquivos nativos Android:

```bash
npx expo prebuild --platform android --clean
```

**O que vai acontecer:**
- Vai criar uma pasta `android/` com o código nativo
- Pode demorar 2-3 minutos
- Vai aparecer várias mensagens (é normal)

**Quando terminar, você verá:**
```
✔ Finished prebuild
```

---

## 🎯 Passo 2: Abrir no Android Studio

### 2.1 Iniciar Android Studio

1. Abra o **Android Studio**
2. Clique em **"Open an Existing Project"**

### 2.2 Selecionar a Pasta

1. Navegue até: `caminho/para/gerenciador-habitos/android`
2. Clique em **"Open"**
3. Aguarde o projeto carregar (pode demorar 1-2 minutos)

**Você verá uma tela assim:**
```
Android Studio
├── app
├── gradle
└── build.gradle
```

---

## 🔨 Passo 3: Gerar o APK

### Opção A: Usando a Interface (Mais Fácil)

1. No menu superior, clique em **Build**
2. Selecione **Build Bundle(s) / APK(s)**
3. Clique em **Build APK(s)**
4. Aguarde terminar (pode demorar 5-10 minutos)

**Você verá:**
```
Build Successful
```

### Opção B: Usando o Terminal (Mais Rápido)

Se preferir usar o terminal em vez da interface:

```bash
cd caminho/para/gerenciador-habitos/android
gradlew.bat assembleRelease
```

**Aguarde terminar. Você verá:**
```
BUILD SUCCESSFUL
```

---

## 📍 Passo 4: Localizar o APK

O arquivo APK foi gerado em:

```
caminho/para/gerenciador-habitos/android/app/build/outputs/apk/release/app-release.apk
```

**Para encontrar facilmente:**

1. Abra o File Explorer do Windows
2. Navegue até: `gerenciador-habitos/android/app/build/outputs/apk/release/`
3. Você verá o arquivo: **`app-release.apk`**

---

## 📱 Passo 5: Instalar no Emulador Android

### 5.1 Criar um Emulador (Se Não Tiver)

1. Abra o **Android Studio**
2. Clique em **Tools** → **Device Manager**
3. Clique em **Create device**
4. Escolha um modelo (ex: **Pixel 5**)
5. Clique em **Next** até terminar
6. Clique em **Finish**

### 5.2 Iniciar o Emulador

1. Na janela **Device Manager**, clique no botão **Play** ▶️
2. Aguarde o emulador iniciar (pode demorar 1-2 minutos)

**Você verá a tela inicial do Android**

### 5.3 Instalar o APK

Abra o terminal e execute:

```bash
adb install caminho/para/app-release.apk
```

**Exemplo completo:**
```bash
adb install "C:\Users\seu_usuario\Downloads\gerenciador-habitos\android\app\build\outputs\apk\release\app-release.apk"
```

**Se `adb` não for reconhecido, use:**

```bash
"C:\Users\seu_usuario\AppData\Local\Android\Sdk\platform-tools\adb.exe" install app-release.apk
```

**Quando terminar, você verá:**
```
Success
```

### 5.4 Abrir o App no Emulador

1. No emulador, procure pelo app **"Gerenciador de Hábitos Semanais"**
2. Clique para abrir
3. Pronto! O app está funcionando! 🎉

---

## 📱 Passo 6: Instalar no Seu Celular Android (Físico)

### 6.1 Preparar o Celular

1. **Conecte o celular no Windows via USB**

2. **Ative "Modo de Desenvolvedor":**
   - Abra **Configurações**
   - Procure por **"Sobre o telefone"**
   - Toque 7 vezes em **"Número da compilação"**
   - Volte para **Configurações**
   - Procure por **"Opções do desenvolvedor"** (novo menu)
   - Ative **"Depuração USB"**
   - Clique em **"Permitir"** quando aparecer a mensagem

3. **Autorizar o PC:**
   - Uma mensagem aparecerá no celular
   - Clique em **"Permitir"**

### 6.2 Instalar o APK

Abra o terminal e execute:

```bash
adb install caminho/para/app-release.apk
```

**Quando terminar:**
```
Success
```

### 6.3 Abrir o App

1. No seu celular, procure pelo app **"Gerenciador de Hábitos Semanais"**
2. Clique para abrir
3. Pronto! O app está no seu celular! 🎉

---

## ⚠️ Problemas Comuns

### Problema: "adb: command not found"

**Solução:**

Use o caminho completo do Android SDK:

```bash
"C:\Users\seu_usuario\AppData\Local\Android\Sdk\platform-tools\adb.exe" install app-release.apk
```

Ou adicione ao PATH do Windows:

1. Abra **Variáveis de Ambiente**
2. Clique em **Editar variáveis de ambiente do sistema**
3. Clique em **Variáveis de ambiente**
4. Em **Variáveis do sistema**, clique em **Path**
5. Clique em **Editar**
6. Clique em **Novo**
7. Adicione: `C:\Users\seu_usuario\AppData\Local\Android\Sdk\platform-tools`
8. Clique em **OK**
9. Reinicie o terminal

### Problema: "Emulator is not starting"

**Solução:**

1. Abra o **Android Studio**
2. Clique em **Tools** → **Device Manager**
3. Clique em **...** (três pontos) do emulador
4. Clique em **Wipe Data**
5. Clique em **Play** novamente

### Problema: "Build failed"

**Solução:**

1. Abra o terminal na pasta do projeto
2. Execute: `npx expo prebuild --platform android --clean`
3. Tente novamente no Android Studio

### Problema: "APK not found"

**Solução:**

1. Verifique se o build foi bem-sucedido
2. Procure em: `android/app/build/outputs/apk/release/`
3. Se não existir, execute novamente: `gradlew.bat assembleRelease`

---

## 🎯 Resumo dos Passos

| Passo | Comando/Ação | Tempo |
|-------|-------------|-------|
| 1 | `npx expo prebuild --platform android --clean` | 2-3 min |
| 2 | Abrir `android/` no Android Studio | 1-2 min |
| 3 | Build → Build APK(s) | 5-10 min |
| 4 | Localizar APK em `app/build/outputs/apk/release/` | 1 min |
| 5 | `adb install app-release.apk` | 1 min |
| 6 | Abrir app no emulador/celular | 1 min |
| **Total** | | **12-20 min** |

---

## ✅ Checklist Final

- [ ] Java JDK instalado (`java -version` funciona)
- [ ] Android Studio instalado
- [ ] Projeto preparado (`npx expo prebuild` executado)
- [ ] Projeto aberto no Android Studio
- [ ] APK gerado com sucesso
- [ ] Emulador criado e iniciado
- [ ] APK instalado no emulador/celular
- [ ] App abrindo e funcionando

---

## 🎉 Pronto!

Seu app está instalado e funcionando no Android! 

**Próximos passos:**

1. Teste todas as funcionalidades
2. Crie alguns hábitos
3. Edite e remova hábitos
4. Teste as validações

Se algo não funcionar, me avisa! 📱

---

**Boa sorte! 🚀**
