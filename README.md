# Fitness App

Bem-vindo ao **Fitness App**, um aplicativo simples de controle de treinos desenvolvido em React Native. Com ele, você pode cadastrar, visualizar, editar e remover seus treinos de forma prática e rápida, além de acompanhar seu progresso e gerenciar seu perfil.

## Funcionalidades

- **Cadastro de Treinos:** Adicione novos treinos com nome, descrição e duração.
- **Listagem de Treinos:** Veja todos os treinos cadastrados em uma lista organizada.
- **Edição de Treinos:** Altere os dados de um treino já cadastrado facilmente.
- **Remoção de Treinos:** Delete treinos indesejados da lista.
- **Persistência Local:** Todos os treinos são salvos no dispositivo usando AsyncStorage.
- **Navegação Intuitiva:** Menu inferior com acesso às telas de Início, Treinos, Progresso e Perfil.
- **Tela de Progresso:** Visualize o espaço para seu acompanhamento de evolução.
- **Tela de Perfil:** Área para futuras configurações e dados do usuário.

## Capturas de Tela

![Home](./assets/screenshot-home.png)
![Treinos](./assets/screenshot-treinos.png)
*Imagens meramente ilustrativas (adicione suas screenshots reais na pasta assets).* 

## Instalação

1. **Clone o repositório:**
   ```bash
   git clone https://github.com/seu-usuario/fitness-app.git
   cd fitness-app
   ```

2. **Instale as dependências:**
   ```bash
   npm install
   # ou
   yarn install
   ```

3. **Execute o app:**
   ```bash
   npx expo start
   ```
   > Ou utilize `react-native run-android` ou `run-ios` se estiver usando React Native CLI.

4. **Abra no dispositivo ou emulador:**
   - No Expo, escaneie o QR code com o aplicativo Expo Go.
   - No CLI, execute no emulador Android/iOS.

## Estrutura de Navegação

- **Início:** Tela inicial de boas-vindas.
- **Treinos:** Gerencie seu histórico de treinos.
- **Progresso:** Área para acompanhar evolução (em desenvolvimento).
- **Perfil:** Visualize e edite informações pessoais (em desenvolvimento).

## Tecnologias Utilizadas

- [React Native](https://reactnative.dev/)
- [Expo](https://expo.dev/) (opcional, recomendado)
- [@react-navigation](https://reactnavigation.org/)
- [@react-native-async-storage/async-storage](https://github.com/react-native-async-storage/async-storage)

## Personalização

Você pode adaptar este app para:
- Adicionar categorias de treino, filtros ou buscas.
- Integrar notificações ou lembretes.
- Ampliar as telas de progresso e perfil conforme sua necessidade.

## Licença

Este projeto é open-source e está sob a licença MIT.

---

Desenvolvido com ❤️ para ajudar você a evoluir seu condicionamento físico!