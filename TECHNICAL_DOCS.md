# Documentação Técnica - Organizador Semanal Pro

## 📁 Estrutura do Projeto

```
organizador-semanal-pro/
├── App.tsx                 # Componente principal da aplicação
├── package.json           # Dependências e scripts do projeto
├── app.json              # Configurações do Expo
├── tsconfig.json         # Configurações do TypeScript
├── babel.config.js       # Configurações do Babel
├── .eslintrc.js          # Configurações do ESLint
├── setup.sh              # Script de inicialização
├── assets/               # Recursos visuais (ícones, splash)
├── types/                # Declarações de tipos personalizadas
│   └── expo.d.ts        # Tipos para módulos Expo
└── README.md            # Documentação principal
```

## 🏗️ Arquitetura do Código

### Interfaces TypeScript Principais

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

### Enums e Constantes

```typescript
enum WeekDay {
  SEGUNDA = 'segunda',
  TERCA = 'terca',
  QUARTA = 'quarta',
  QUINTA = 'quinta',
  SEXTA = 'sexta',
  SABADO = 'sabado',
  DOMINGO = 'domingo',
}
```

## 🧩 Componentes Principais

### 1. App (Componente Raiz)
- Gerencia navegação entre tabs
- Mantém estado global da aplicação
- Controla modais e interações

### 2. TaskItem
- Renderiza tarefa individual
- Permite edição inline
- Gerencia estados de conclusão

### 3. DaySelector
- Navegação entre dias da semana
- Indicadores visuais de progresso
- Interface horizontal scrollável

### 4. Dashboard
- Estatísticas visuais
- Gráficos de progresso
- Insights de produtividade

### 5. OrganizationTip
- Dicas rotativas automáticas
- Animações de transição
- Conteúdo educativo

## 🎨 Sistema de Estilos

### Paleta de Cores
```typescript
const COLORS = {
  primary: '#667eea',      // Azul principal
  primaryDark: '#764ba2',  // Roxo para gradientes
  success: '#4CAF50',      // Verde para sucesso
  warning: '#FF9800',      // Laranja para avisos
  error: '#F44336',        // Vermelho para erros
  background: '#F5F7FA',   // Cinza claro de fundo
  white: '#FFFFFF',        // Branco puro
  text: '#333333',         // Texto principal
  textLight: '#666666',    // Texto secundário
  border: '#E0E0E0',       // Bordas sutis
};
```

### Dimensões e Espacamentos
- Padding padrão: 16px
- Margin entre componentes: 8px
- Border radius: 8px (pequeno), 12px (médio), 16px (grande)
- Sombras: elevation 2-4 para Android, shadowOpacity 0.1-0.3 para iOS

## ⚙️ Gerenciamento de Estado

### useReducer Pattern
O app utiliza `useReducer` para gerenciar o estado complexo das tarefas:

```typescript
type TaskAction =
  | { type: 'ADD_TASK'; payload: { day: WeekDay; task: Task } }
  | { type: 'TOGGLE_TASK'; payload: { day: WeekDay; taskId: string } }
  | { type: 'DELETE_TASK'; payload: { day: WeekDay; taskId: string } }
  | { type: 'EDIT_TASK'; payload: { day: WeekDay; taskId: string; updates: Partial<Task> } };
```

### Hooks Utilizados
- `useState` - Estados simples e locais
- `useReducer` - Estado complexo das tarefas
- `useEffect` - Efeitos colaterais e timers
- `Animated.Value` - Animações customizadas

## 🔧 Configurações Técnicas

### TypeScript
- Modo strict ativado
- Tipagem explícita obrigatória
- Interfaces bem definidas
- Generics onde apropriado

### Expo
- SDK 50.0.0
- Linear Gradient para efeitos visuais
- Vector Icons para ícones consistentes
- Status Bar configurada

### Performance
- Componentes funcionais otimizados
- FlatList para listas longas (preparado)
- Lazy loading considerado
- Memoização de cálculos pesados

## 📱 Compatibilidade

### Android
- Min SDK: 28 (Android 9)
- Target SDK: 35 (Android 15)
- Compile SDK: 35
- Gradle: 9.1.0
- Kotlin: 2.0.20

### iOS
- Suporte para iPhone e iPad
- Interface adaptada para notch
- SafeAreaView implementado
- Status bar configurada

## 🧪 Testes e Qualidade

### Preparado para Testes
- Estrutura modular facilitando testes unitários
- Componentes com props bem definidas
- Lógica de negócio separada da UI
- Funções puras para cálculos

### Sugestões de Teste
```typescript
// Exemplo de teste para reducer
describe('tasksReducer', () => {
  it('should add task correctly', () => {
    const action = {
      type: 'ADD_TASK',
      payload: { day: WeekDay.SEGUNDA, task: mockTask }
    };
    const newState = tasksReducer(initialState, action);
    expect(newState.segunda).toHaveLength(1);
  });
});
```

## 🚀 Extensibilidade

### Funcionalidades Futuras Preparadas
- Persistência: Interface de repository já considerada
- API: Estrutura permite integração fácil com backend
- Themes: Sistema de cores centralizado
- Internacionalização: Strings organizadas para i18n

### Pontos de Extensão
- `ORGANIZATION_TIPS`: Array facilmente extensível
- Enum `WeekDay`: Suporte a diferentes culturas
- Interface `Task`: Campos adicionais sem breaking changes
- Componentes: Props opcionais para customização

## 🔐 Boas Práticas Implementadas

### Código Limpo
- Nomes descritivos e significativos
- Funções com responsabilidade única
- Comentários explicando o "porquê", não o "como"
- Estrutura de pastas lógica

### TypeScript
- Tipos explícitos em todas as interfaces
- Union types para valores específicos
- Generic types onde aplicável
- Strict mode ativo

### React Native
- Componentes funcionais exclusivamente
- Hooks seguindo regras oficiais
- Props drilling evitado
- Performance considerada em cada componente

### UX/UI
- Feedback visual imediato
- Animações suaves e significativas
- Acessibilidade considerada
- Design consistente

---

*Esta documentação técnica serve como guia para desenvolvedores que desejam entender, manter ou estender o Organizador Semanal Pro.*
