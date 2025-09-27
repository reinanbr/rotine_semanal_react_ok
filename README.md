# Organizador Semanal Pro

Um aplicativo mobile moderno desenvolvido com React Native, TypeScript e Expo para gerenciar e organizar sua rotina semanal de forma intuitiva e eficiente.

## 🚀 Características Principais

### 📱 Interface Moderna e Intuitiva
- Design limpo e minimalista com gradientes suaves
- Navegação por tabs entre Rotina e Dashboard
- Seletor visual de dias da semana com indicadores de progresso
- Tema em tons de azul e roxo para transmitir foco e tranquilidade

### ✅ Gerenciamento de Tarefas
- Criação, edição e exclusão de tarefas
- Sistema de prioridades (Alta, Média, Baixa) com indicadores coloridos
- Status de conclusão com animações visuais
- Organização por dias da semana
- Campos opcionais para horário e descrição detalhada

### 📊 Dashboard com Estatísticas
- Gráfico circular de progresso semanal
- Consistência diária com indicadores visuais
- Insights inteligentes sobre produtividade
- Métricas de conclusão e performance

### 💡 Sistema de Dicas
- Dicas rotativas de organização e produtividade
- Conselhos baseados em metodologias comprovadas
- Interface animada com transições suaves

## 🛠️ Especificações Técnicas

### Tecnologias Utilizadas
- **React Native** - Framework principal
- **TypeScript** - Tipagem estrita e robusta
- **Expo** - Plataforma de desenvolvimento
- **Expo Linear Gradient** - Gradientes nativos
- **Expo Vector Icons** - Ícones consistentes

### Configurações do Projeto
- **Gradle**: 9.1.0
- **Kotlin**: 2.0.20
- **Compile SDK**: 35 (Android 15)
- **Target SDK**: 35 (Android 15)
- **Min SDK**: 28 (Android 9)

### Arquitetura
- **Componentes Funcionais** com React Hooks
- **useReducer** para gerenciamento de estado complexo
- **TypeScript Interfaces** para tipagem rigorosa
- **Separação de responsabilidades** em componentes reutilizáveis

## 📋 Estrutura do Código

### Principais Interfaces TypeScript
```typescript
interface Task {
  id: string;
  title: string;
  description: string;
  startTime?: string;
  isCompleted: boolean;
  priority: 'low' | 'medium' | 'high';
  createdAt: Date;
}

interface WeeklyTasks {
  [key: string]: Task[];
}

interface WeeklyStats {
  totalTasks: number;
  completedTasks: number;
  completionRate: number;
  dailyCompletion: Record<WeekDay, number>;
}
```

### Componentes Principais
- **App** - Componente principal com navegação
- **TaskItem** - Componente individual de tarefa
- **DaySelector** - Seletor de dias da semana
- **Dashboard** - Painel de estatísticas
- **OrganizationTip** - Dicas rotativas

## 🎨 Design e UX

### Paleta de Cores
- **Primary**: #667eea → #764ba2 (Gradiente principal)
- **Success**: #4CAF50 (Tarefas concluídas)
- **Warning**: #FF9800 (Prioridade média)
- **Error**: #F44336 (Prioridade alta)
- **Background**: #F5F7FA (Fundo suave)

### Características de UX
- **Feedback Visual** - Animações e transições suaves
- **Acessibilidade** - Ícones e cores com significado claro
- **Responsividade** - Layout adaptável para diferentes telas
- **Performance** - Componentes otimizados com memo e callbacks

## 📦 Instalação e Execução

### Pré-requisitos
- Node.js (versão 18 ou superior)
- Expo CLI instalado globalmente
- Android Studio ou Xcode para simuladores

### Comandos
```bash
# Instalar dependências
npm install

# Iniciar o servidor de desenvolvimento
npm start

# Executar no Android
npm run android

# Executar no iOS
npm run ios

# Executar na web
npm run web

# Verificar tipos TypeScript
npm run type-check
```

## 🔧 Funcionalidades Detalhadas

### Gestão de Tarefas
1. **Criação**: Modal intuitivo com campos de título, descrição, horário e prioridade
2. **Edição**: Edição inline com validação em tempo real
3. **Conclusão**: Toggle visual com animações de feedback
4. **Exclusão**: Confirmação antes da remoção definitiva

### Navegação e Organização
1. **Seletor de Dias**: Interface horizontal com progresso visual
2. **Filtros**: Visualização por dia da semana
3. **Estados Vazios**: Mensagens e ícones explicativos
4. **Persistência**: Estado mantido durante a sessão

### Analytics e Insights
1. **Progresso Circular**: Visualização percentual de conclusão
2. **Consistência**: Mapa de calor da semana
3. **Métricas**: Estatísticas detalhadas de produtividade
4. **Insights**: Análise automática do melhor dia e tendências

## 🚀 Próximas Features (Roadmap)

- [ ] Persistência com AsyncStorage
- [ ] Notificações push para lembretes
- [ ] Temas customizáveis (claro/escuro)
- [ ] Sincronização na nuvem
- [ ] Histórico de semanas anteriores
- [ ] Exportação de relatórios
- [ ] Integração com calendário nativo
- [ ] Widget para tela inicial

## 👨‍💻 Desenvolvido por

**Engenheiro React Native Sênior** com especialização em:
- Arquitetura de componentes reutilizáveis
- TypeScript avançado
- Ecossistema Expo
- UI/UX mobile performática

---

*Este projeto representa as melhores práticas de desenvolvimento React Native com TypeScript, priorizando código limpo, arquitetura escalável e experiência do usuário excepcional.*
