# Rise - RPG de Produtividade Pessoal

Rise é um aplicativo de desenvolvimento pessoal gamificado. O objetivo do aplicativo é transformar suas tarefas, hábitos e aprendizados diários em um jogo (RPG) para manter sua disciplina através de recompensas visuais e psicológicas. Nele você pode obter experiência (XP), moedas, gerenciar seu nível de foco mental e energia física, além de debloquear habilidades e *perks*.

## O que foi implementado

O app foi construído utilizando:
- **React Native & Expo**: Framework principal para o app mobile, garantindo uma interface rápida e compilável tanto para Android quanto para iOS.
- **Expo Router**: Roteamento por arquivos (sistema moderno de abas e telas da Expo).
- **Zustand**: Gerenciamento de estado global da aplicação. Utilizamos o `persist` para salvar seu progresso localmente usando o *AsyncStorage* (os dados ficam salvos no seu aparelho celular).
- **Lucide React Native**: Biblioteca de ícones modernos para a interface gráfica.
- **Design System Customizado**: Cores neon (estilo Cyberpunk/Dark), bordas arredondadas e sombras projetadas (glow).

### Principais Funcionalidades
1. **Dashboard (Home)**: Painel de Atributos com barras de XP, Foco, Energia e Moedas. Missões divididas em Diárias, Bônus e de Up, todas com recompensas atreladas (XP e Coins) e punições de energia ou XP.
2. **Forja de Entidades (Admin)**: Painel administrativo secreto ao tocar no avatar. Permite adicionar, editar ou remover *Quests*, *Skills*, *Perks*, Projetos (Bots) e Itens da Loja com controle dinâmico.
3. **Sistema de Custo Mental e Físico**: Missões esgotam suas barras. A lógica de "Terminar o dia" reseta os bônus e missões, reestabelece a energia e computa penalidades de XP.
4. **Skills e Perks**: Telas separadas para o crescimento técnico e "bônus" de conhecimentos diversos adquiridos no mundo real.
5. **Loja**: Uso das moedas ganhas nas missões para comprar pequenas recompensas da vida real (Ócio, Jogo novo, Refeição Livre).

---

## Como rodar o app em modo Desenvolvimento

Para testar no seu **Motorola Edge 60** de forma extremamente rápida sem precisar gerar um arquivo instalável:

1. Baixe o aplicativo **Expo Go** na Google Play Store do seu Motorola Edge 60.
2. Certifique-se de que o computador e o seu celular estão na **mesma rede Wi-Fi**.
3. No terminal do seu computador (dentro da pasta do projeto), instale as dependências:
   ```bash
   npm install
   ```
4. Inicie o servidor:
   ```bash
   npm run start
   ```
5. Um QR Code enorme vai aparecer no terminal. Abra a câmera do seu Motorola Edge 60 (ou o próprio app Expo Go) e escaneie o código.
6. O app vai carregar no celular em tempo real. Qualquer alteração que você salvar no código aparecerá instantaneamente nele.

---

## Como compilar o App (APK) para instalar no Motorola Edge 60

Para gerar um arquivo `.apk` de produção para instalar de forma permanente no seu dispositivo, recomendamos o **EAS (Expo Application Services)**:

1. Crie uma conta gratuita em [expo.dev](https://expo.dev) caso não tenha.
2. Instale a interface do EAS no seu computador:
   ```bash
   npm install -g eas-cli
   ```
3. Faça login com a conta criada:
   ```bash
   eas login
   ```
4. Configure o projeto para compilação.
   ```bash
   eas build:configure
   ```
5. Abra o arquivo `eas.json` gerado na raiz do seu projeto e certifique-se de que o profile de Android esteja configurado para gerar um APK local, dessa forma:
   ```json
   {
     "build": {
       "preview": {
         "android": {
           "buildType": "apk"
         }
       }
     }
   }
   ```
6. Dispare o comando de build na nuvem da Expo:
   ```bash
   eas build -p android --profile preview
   ```
7. A Expo enviará o código para os servidores deles, efetuará o build do Android e te retornará um **Link de Download** do arquivo `.apk`.
8. Baixe esse arquivo `.apk` no seu **Motorola Edge 60**, autorize a instalação de fontes desconhecidas no Android, e você terá o aplicativo **Rise** instalado permanentemente como um app nativo no seu celular!

---

## Como compilar o App localmente na sua máquina

Se você não quiser usar os servidores da Expo para compilar na nuvem (ou se a fila estiver demorando), você pode fazer o **build local** diretamente na sua máquina.

### Pré-requisitos:
- Ter o Java Development Kit (JDK) instalado.
- Ter o Android Studio ou o Android SDK configurado no seu ambiente com as variáveis de sistema (`ANDROID_HOME`).

### Passos:
1. Certifique-se de que a configuração do `eas.json` continua com o `"buildType": "apk"` como explicado na seção anterior.
2. Execute o comando com a flag `--local`:
   ```bash
   eas build -p android --profile preview --local
   ```
3. O EAS CLI vai identificar que é um build local, usará o SDK do Android da sua máquina, e após alguns minutos de compilação, o arquivo `build-xxx.apk` será gerado fisicamente na raiz do seu projeto.
4. Conecte seu Motorola Edge 60 via cabo USB, copie o arquivo gerado para a memória dele e instale!
