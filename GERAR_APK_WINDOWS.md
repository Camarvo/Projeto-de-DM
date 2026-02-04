# 🚀 Gerar APK no Windows - Guia Simplificado

## ⚡ Solução Rápida (Sem EAS)

O comando `eas` não está funcionando no seu Windows. Vou te dar uma **solução alternativa mais simples**!

---

## Opção 1: Usar Expo Go (Mais Rápido - SEM APK)

Se você quer testar o app rapidamente **sem gerar APK**:

### Passo 1: Baixar Expo Go
- Android: https://play.google.com/store/apps/details?id=host.exp.exponent
- iOS: https://apps.apple.com/app/expo-go/id982107779

### Passo 2: Rodar o servidor
```bash
cd caminho/para/gerenciador-habitos
npx expo start
```

### Passo 3: Escanear QR Code
- Abra o Expo Go no seu celular
- Aponte para o QR code que aparece no terminal
- Pronto! O app abre no seu celular

**Vantagem:** Funciona em 2 minutos
**Desvantagem:** Precisa do Expo Go instalado

---

## Opção 2: Gerar APK Localmente (Recomendado)

### Pré-requisitos

Você precisa ter instalado no Windows:

1. **Android Studio** (com SDK)
   - Download: https://developer.android.com/studio
   - Instale com as opções padrão

2. **Java JDK** (se não tiver)
   - Download: https://www.oracle.com/java/technologies/downloads/
   - Escolha a versão LTS mais recente

### Verificar Instalação

Abra o terminal e verifique:

```bash
java -version
```

Deve aparecer algo como:
```
openjdk version "11.0.28"
```

Se não aparecer nada, instale Java.

---

### Passo 1: Preparar o Projeto

```bash
cd caminho/para/gerenciador-habitos
npx expo prebuild --platform android --clean
```

**O que vai acontecer:**
- Vai criar uma pasta `android/` com o código nativo
- Pode demorar 2-3 minutos

---

### Passo 2: Gerar o APK

Abra o **Android Studio**:

1. Clique em "Open an Existing Project"
2. Navegue até a pasta `gerenciador-habitos/android`
3. Selecione e clique "Open"
4. Aguarde o projeto carregar (pode demorar)
5. Clique em **Build** → **Build Bundle(s) / APK(s)** → **Build APK(s)**
6. Aguarde terminar

**Resultado:**
```
android/app/build/outputs/apk/release/app-release.apk
```

---

### Passo 2 Alternativo: Usar Terminal (Mais Rápido)

Se preferir usar o terminal em vez do Android Studio:

```bash
cd caminho/para/gerenciador-habitos/android
gradlew.bat assembleRelease
```

**Resultado:**
```
app/build/outputs/apk/release/app-release.apk
```

---

## 📱 Instalar o APK no Celular

### Android Físico:

1. **Conecte o celular no Windows via USB**

2. **Ative "Modo de Desenvolvedor":**
   - Configurações → Sobre o telefone
   - Toque 7 vezes em "Número da compilação"
   - Volte para Configurações → Opções do desenvolvedor
   - Ative "Depuração USB"

3. **Instale o APK:**
```bash
adb install caminho/para/app-release.apk
```

Se `adb` não for reconhecido, use o caminho completo do Android SDK:
```bash
"C:\Users\seu_usuario\AppData\Local\Android\Sdk\platform-tools\adb.exe" install app-release.apk
```

4. **Pronto!** O app aparecerá na sua tela inicial

---

### Emulador Android:

1. **Abra o Android Studio**
2. **Crie um emulador virtual:**
   - Tools → Device Manager
   - Clique em "Create device"
   - Escolha um modelo (ex: Pixel 5)
   - Clique "Next" até terminar
3. **Inicie o emulador**
4. **Instale o APK:**
```bash
adb install app-release.apk
```

---

## ❌ Se Nada Funcionar

### Solução Nuclear: Usar Expo Go (Garantido)

```bash
cd caminho/para/gerenciador-habitos
npx expo start --web
```

Abre no navegador do seu celular:
```
http://seu_ip_windows:8081
```

**Encontrar seu IP:**
```bash
ipconfig
```

Procure por "IPv4 Address" (algo como `192.168.x.x`)

---

## 🎯 Resumo das Opções

| Opção | Tempo | Dificuldade | Resultado |
|-------|-------|------------|-----------|
| **Expo Go** | 2 min | Fácil | App no celular (com Expo Go) |
| **Android Studio** | 15 min | Médio | APK instalável |
| **Terminal + Gradle** | 20 min | Difícil | APK instalável |
| **Navegador** | 5 min | Fácil | App no navegador do celular |

---

## 📞 Dúvidas Frequentes

**P: Qual é a mais fácil?**
R: Expo Go - só baixa o app e escaneia o QR code

**P: Qual é a mais profissional?**
R: Android Studio - gera um APK real

**P: Posso publicar o APK na Play Store?**
R: Sim! Mas precisa assinar com uma chave de assinatura

**P: Quanto tempo demora?**
R: Expo Go: 2 min | Android Studio: 15 min | Terminal: 20 min

---

## 🚀 Recomendação

Se você quer testar rapidinho:
```bash
npx expo start
```
Depois abre no Expo Go do seu celular.

Se você quer um APK real:
Use o Android Studio (mais visual e fácil).

---

**Boa sorte! 🎉**
