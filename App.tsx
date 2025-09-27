/**
 * Organizador Semanal Pro
 * Aplicativo mobile para gerenciamento de rotina semanal
 * 
 * Especificações Técnicas:
 * - React Native + Expo
 * - TypeScript com tipagem estrita
 * - Gradle 9.1.0, Kotlin 2.0.20
 * - compileSdk: 35, targetSdk: 35, minSdk: 28
 * 
 * @author Engenheiro React Native Sênior
 * @version 1.0.0
 */

import React, { useState, useReducer, useEffect } from 'react';
import {
  StyleSheet,
  Text,
  View,
  ScrollView,
  TouchableOpacity,
  Modal,
  TextInput,
  Alert,
  Dimensions,
  StatusBar,
  SafeAreaView,
  Animated,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';

// ==================== COMPONENTE DE ÍCONE SIMPLES ====================

/**
 * Componente simples para ícones usando símbolos Unicode
 * Substitui temporariamente os SimpleIcon para evitar problemas de fonte
 */
interface SimpleIconProps {
  name: string;
  size?: number;
  color?: string;
}

const SimpleIcon: React.FC<SimpleIconProps> = ({ name, size = 24, color = '#000' }) => {
  const iconMap: Record<string, string> = {
    'checkmark-circle': '✓',
    'ellipse-outline': '○',
    'checkmark': '✓',
    'close': '✕',
    'time-outline': '🕐',
    'create-outline': '✎',
    'trash-outline': '🗑',
    'trophy-outline': '🏆',
    'trending-up-outline': '📈',
    'bulb-outline': '💡',
    'list-outline': '📋',
    'analytics-outline': '📊',
    'calendar-outline': '📅',
    'add': '+',
  };

  return (
    <Text style={{ fontSize: size, color, fontFamily: 'System' }}>
      {iconMap[name] || '•'}
    </Text>
  );
};

// ==================== INTERFACES E TIPOS ====================

/**
 * Interface para definição de uma tarefa individual
 * Contém todas as propriedades necessárias para gerenciar uma atividade
 */
interface Task {
  id: string;
  title: string;
  description: string;
  startTime?: string;
  isCompleted: boolean;
  priority: 'low' | 'medium' | 'high';
  createdAt: Date;
}

/**
 * Enum para os dias da semana em português
 * Facilita a navegação e organização das tarefas
 */
enum WeekDay {
  SEGUNDA = 'segunda',
  TERCA = 'terca',
  QUARTA = 'quarta',
  QUINTA = 'quinta',
  SEXTA = 'sexta',
  SABADO = 'sabado',
  DOMINGO = 'domingo',
}

/**
 * Mapeamento dos dias da semana para exibição
 */
const WEEK_DAYS_DISPLAY: Record<WeekDay, string> = {
  [WeekDay.SEGUNDA]: 'SEG',
  [WeekDay.TERCA]: 'TER',
  [WeekDay.QUARTA]: 'QUA',
  [WeekDay.QUINTA]: 'QUI',
  [WeekDay.SEXTA]: 'SEX',
  [WeekDay.SABADO]: 'SAB',
  [WeekDay.DOMINGO]: 'DOM',
};

/**
 * Interface para o estado global da aplicação
 * Organiza as tarefas por dia da semana
 */
interface WeeklyTasks {
  [key: string]: Task[];
}

/**
 * Ações disponíveis no reducer para gerenciamento de estado
 */
type TaskAction =
  | { type: 'ADD_TASK'; payload: { day: WeekDay; task: Task } }
  | { type: 'TOGGLE_TASK'; payload: { day: WeekDay; taskId: string } }
  | { type: 'DELETE_TASK'; payload: { day: WeekDay; taskId: string } }
  | { type: 'EDIT_TASK'; payload: { day: WeekDay; taskId: string; updates: Partial<Task> } };

/**
 * Interface para estatísticas semanais
 */
interface WeeklyStats {
  totalTasks: number;
  completedTasks: number;
  completionRate: number;
  dailyCompletion: Record<WeekDay, number>;
}

/**
 * Dicas de organização para exibição rotativa
 */
const ORGANIZATION_TIPS = [
  'Use a Regra dos 2 Minutos: Se algo leva menos de 2 minutos, faça agora!',
  'Sempre defina 3 Prioridades Máximas Diárias para manter o foco',
  'Prepare suas roupas e materiais na noite anterior',
  'Revise sua agenda toda manhã para ter clareza do dia',
  'Faça uma pausa de 5 minutos a cada hora para manter a produtividade',
  'Use a técnica Pomodoro: 25min focado + 5min descanso',
  'Termine sempre o dia organizando o ambiente para amanhã',
];

// ==================== REDUCER E ESTADO INICIAL ====================

/**
 * Estado inicial com estrutura vazia para todos os dias da semana
 */
const initialWeeklyTasks: WeeklyTasks = {
  [WeekDay.SEGUNDA]: [],
  [WeekDay.TERCA]: [],
  [WeekDay.QUARTA]: [],
  [WeekDay.QUINTA]: [],
  [WeekDay.SEXTA]: [],
  [WeekDay.SABADO]: [],
  [WeekDay.DOMINGO]: [],
};

/**
 * Reducer para gerenciamento do estado das tarefas
 * Implementa todas as operações CRUD necessárias
 */
const tasksReducer = (state: WeeklyTasks, action: TaskAction): WeeklyTasks => {
  switch (action.type) {
    case 'ADD_TASK':
      return {
        ...state,
        [action.payload.day]: [...state[action.payload.day], action.payload.task],
      };

    case 'TOGGLE_TASK':
      return {
        ...state,
        [action.payload.day]: state[action.payload.day].map(task =>
          task.id === action.payload.taskId
            ? { ...task, isCompleted: !task.isCompleted }
            : task
        ),
      };

    case 'DELETE_TASK':
      return {
        ...state,
        [action.payload.day]: state[action.payload.day].filter(
          task => task.id !== action.payload.taskId
        ),
      };

    case 'EDIT_TASK':
      return {
        ...state,
        [action.payload.day]: state[action.payload.day].map(task =>
          task.id === action.payload.taskId
            ? { ...task, ...action.payload.updates }
            : task
        ),
      };

    default:
      return state;
  }
};

// ==================== COMPONENTES AUXILIARES ====================

/**
 * Componente para exibir uma tarefa individual
 * Inclui todas as funcionalidades de interação
 */
interface TaskItemProps {
  task: Task;
  onToggle: () => void;
  onDelete: () => void;
  onEdit: (updates: Partial<Task>) => void;
}

const TaskItem: React.FC<TaskItemProps> = ({ task, onToggle, onDelete, onEdit }) => {
  const [isEditing, setIsEditing] = useState(false);
  const [editTitle, setEditTitle] = useState(task.title);
  const [editDescription, setEditDescription] = useState(task.description);

  const handleSaveEdit = () => {
    if (editTitle.trim()) {
      onEdit({ title: editTitle, description: editDescription });
      setIsEditing(false);
    }
  };

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case 'high': return '#FF6B6B';
      case 'medium': return '#FFB74D';
      case 'low': return '#81C784';
      default: return '#81C784';
    }
  };

  return (
    <View style={[styles.taskItem, task.isCompleted && styles.taskCompleted]}>
      <TouchableOpacity onPress={onToggle} style={styles.taskCheckbox}>
        <SimpleIcon
          name={task.isCompleted ? 'checkmark-circle' : 'ellipse-outline'}
          size={24}
          color={task.isCompleted ? '#4CAF50' : '#9E9E9E'}
        />
      </TouchableOpacity>

      <View style={styles.taskContent}>
        {isEditing ? (
          <View style={styles.editContainer}>
            <TextInput
              style={styles.editInput}
              value={editTitle}
              onChangeText={setEditTitle}
              placeholder="Título da tarefa"
              maxLength={50}
            />
            <TextInput
              style={[styles.editInput, styles.editInputMulti]}
              value={editDescription}
              onChangeText={setEditDescription}
              placeholder="Descrição (opcional)"
              multiline
              maxLength={200}
            />
            <View style={styles.editActions}>
              <TouchableOpacity onPress={handleSaveEdit} style={styles.saveButton}>
                <SimpleIcon name="checkmark" size={16} color="#FFFFFF" />
              </TouchableOpacity>
              <TouchableOpacity onPress={() => setIsEditing(false)} style={styles.cancelButton}>
                <SimpleIcon name="close" size={16} color="#FFFFFF" />
              </TouchableOpacity>
            </View>
          </View>
        ) : (
          <>
            <View style={styles.taskHeader}>
              <Text style={[styles.taskTitle, task.isCompleted && styles.taskTitleCompleted]}>
                {task.title}
              </Text>
              <View style={[styles.priorityBadge, { backgroundColor: getPriorityColor(task.priority) }]} />
            </View>
            {task.description ? (
              <Text style={[styles.taskDescription, task.isCompleted && styles.taskDescriptionCompleted]}>
                {task.description}
              </Text>
            ) : null}
            {task.startTime ? (
              <Text style={styles.taskTime}>
                <SimpleIcon name="time-outline" size={14} color="#9E9E9E" /> {task.startTime}
              </Text>
            ) : null}
          </>
        )}
      </View>

      {!isEditing && (
        <View style={styles.taskActions}>
          <TouchableOpacity onPress={() => setIsEditing(true)} style={styles.actionButton}>
            <SimpleIcon name="create-outline" size={18} color="#2196F3" />
          </TouchableOpacity>
          <TouchableOpacity onPress={onDelete} style={styles.actionButton}>
            <SimpleIcon name="trash-outline" size={18} color="#F44336" />
          </TouchableOpacity>
        </View>
      )}
    </View>
  );
};

/**
 * Componente para seleção de dia da semana
 * Interface intuitiva com indicadores visuais
 */
interface DaySelectorProps {
  selectedDay: WeekDay;
  onDaySelect: (day: WeekDay) => void;
  weeklyTasks: WeeklyTasks;
}

const DaySelector: React.FC<DaySelectorProps> = ({ selectedDay, onDaySelect, weeklyTasks }) => {
  return (
    <View style={styles.daySelector}>
      <ScrollView horizontal showsHorizontalScrollIndicator={false}>
        {Object.values(WeekDay).map((day) => {
          const tasksForDay = weeklyTasks[day];
          const completedTasks = tasksForDay.filter(task => task.isCompleted).length;
          const totalTasks = tasksForDay.length;
          const completionRate = totalTasks > 0 ? completedTasks / totalTasks : 0;
          
          return (
            <TouchableOpacity
              key={day}
              style={[
                styles.dayButton,
                selectedDay === day && styles.dayButtonSelected,
              ]}
              onPress={() => onDaySelect(day)}
            >
              <Text style={[
                styles.dayButtonText,
                selectedDay === day && styles.dayButtonTextSelected,
              ]}>
                {WEEK_DAYS_DISPLAY[day]}
              </Text>
              <View style={styles.dayProgress}>
                <View 
                  style={[
                    styles.dayProgressBar,
                    { width: `${completionRate * 100}%` }
                  ]} 
                />
              </View>
              <Text style={styles.dayTaskCount}>
                {completedTasks}/{totalTasks}
              </Text>
            </TouchableOpacity>
          );
        })}
      </ScrollView>
    </View>
  );
};

/**
 * Componente Dashboard com estatísticas visuais
 * Apresenta métricas de progresso e consistência
 */
interface DashboardProps {
  weeklyTasks: WeeklyTasks;
}

const Dashboard: React.FC<DashboardProps> = ({ weeklyTasks }) => {
  // Cálculo das estatísticas semanais
  const calculateStats = (): WeeklyStats => {
    let totalTasks = 0;
    let completedTasks = 0;
    const dailyCompletion: Record<WeekDay, number> = {} as Record<WeekDay, number>;

    Object.entries(weeklyTasks).forEach(([day, tasks]) => {
      const taskArray = tasks as Task[]; // Tipagem explícita
      const completed = taskArray.filter(task => task.isCompleted).length;
      totalTasks += taskArray.length;
      completedTasks += completed;
      dailyCompletion[day as WeekDay] = taskArray.length > 0 ? (completed / taskArray.length) * 100 : 0;
    });

    return {
      totalTasks,
      completedTasks,
      completionRate: totalTasks > 0 ? (completedTasks / totalTasks) * 100 : 0,
      dailyCompletion,
    };
  };

  const stats = calculateStats();

  const getCompletionIcon = (rate: number) => {
    if (rate === 100) return 'checkmark-circle';
    if (rate >= 50) return 'checkmark-circle-outline';
    if (rate > 0) return 'time-outline';
    return 'ellipse-outline';
  };

  const getCompletionColor = (rate: number) => {
    if (rate === 100) return '#4CAF50';
    if (rate >= 50) return '#FF9800';
    if (rate > 0) return '#2196F3';
    return '#9E9E9E';
  };

  return (
    <ScrollView style={styles.dashboard}>
      {/* Gráfico de Progresso Principal */}
      <View style={styles.progressCard}>
        <LinearGradient
          colors={['#667eea', '#764ba2']}
          style={styles.progressCardGradient}
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 1 }}
        >
          <Text style={styles.progressTitle}>Progresso Semanal</Text>
          <View style={styles.progressCircleContainer}>
            <View style={styles.progressCircle}>
              <Text style={styles.progressPercentage}>
                {Math.round(stats.completionRate)}%
              </Text>
              <Text style={styles.progressSubtitle}>Concluído</Text>
            </View>
          </View>
          <Text style={styles.progressStats}>
            {stats.completedTasks} de {stats.totalTasks} tarefas
          </Text>
        </LinearGradient>
      </View>

      {/* Consistência Diária */}
      <View style={styles.consistencyCard}>
        <Text style={styles.cardTitle}>Consistência Diária</Text>
        <View style={styles.consistencyGrid}>
          {Object.entries(WEEK_DAYS_DISPLAY).map(([day, displayName]) => {
            const rate = stats.dailyCompletion[day as WeekDay];
            return (
              <View key={day} style={styles.consistencyItem}>
                <SimpleIcon
                  name={getCompletionIcon(rate)}
                  size={24}
                  color={getCompletionColor(rate)}
                />
                <Text style={styles.consistencyDay}>{displayName}</Text>
                <Text style={styles.consistencyRate}>{Math.round(rate)}%</Text>
              </View>
            );
          })}
        </View>
      </View>

      {/* Insights e Resumo */}
      <View style={styles.insightsCard}>
        <Text style={styles.cardTitle}>Insights da Semana</Text>
        <View style={styles.insightItem}>
          <SimpleIcon name="trophy-outline" size={20} color="#FFD700" />
          <Text style={styles.insightText}>
            Melhor dia: {Object.entries(stats.dailyCompletion)
              .reduce((a, b) => a[1] > b[1] ? a : b)[0]
              .charAt(0).toUpperCase() + Object.entries(stats.dailyCompletion)
              .reduce((a, b) => a[1] > b[1] ? a : b)[0].slice(1)}
          </Text>
        </View>
        <View style={styles.insightItem}>
          <SimpleIcon name="trending-up-outline" size={20} color="#4CAF50" />
          <Text style={styles.insightText}>
            Produtividade geral: {stats.completionRate >= 70 ? 'Excelente!' : 
                                  stats.completionRate >= 50 ? 'Boa!' : 'Pode melhorar'}
          </Text>
        </View>
        <View style={styles.insightItem}>
          <SimpleIcon name="time-outline" size={20} color="#2196F3" />
          <Text style={styles.insightText}>
            Média diária: {Math.round(stats.totalTasks / 7)} tarefas por dia
          </Text>
        </View>
      </View>
    </ScrollView>
  );
};

/**
 * Componente para dicas de organização
 * Exibe dicas rotativas para otimização da rotina
 */
const OrganizationTip: React.FC = () => {
  const [currentTipIndex, setCurrentTipIndex] = useState(0);
  const [fadeAnim] = useState(new Animated.Value(1));

  useEffect(() => {
    const interval = setInterval(() => {
      Animated.sequence([
        Animated.timing(fadeAnim, {
          toValue: 0,
          duration: 300,
          useNativeDriver: true,
        }),
        Animated.timing(fadeAnim, {
          toValue: 1,
          duration: 300,
          useNativeDriver: true,
        }),
      ]).start();

      setCurrentTipIndex((prev: number) => (prev + 1) % ORGANIZATION_TIPS.length);
    }, 5000);

    return () => clearInterval(interval);
  }, [fadeAnim]);

  return (
    <View style={styles.tipCard}>
      <View style={styles.tipHeader}>
        <SimpleIcon name="bulb-outline" size={20} color="#FFB74D" />
        <Text style={styles.tipTitle}>Dica de Organização</Text>
      </View>
      <Animated.Text style={[styles.tipText, { opacity: fadeAnim }]}>
        {ORGANIZATION_TIPS[currentTipIndex]}
      </Animated.Text>
    </View>
  );
};

// ==================== COMPONENTE PRINCIPAL ====================

/**
 * Componente principal da aplicação
 * Gerencia navegação entre abas e estado global
 */
const App: React.FC = () => {
  // Estados principais da aplicação
  const [weeklyTasks, dispatch] = useReducer(tasksReducer, initialWeeklyTasks);
  const [selectedDay, setSelectedDay] = useState<WeekDay>(WeekDay.SEGUNDA);
  const [activeTab, setActiveTab] = useState<'tasks' | 'dashboard'>('tasks');
  const [isAddModalVisible, setIsAddModalVisible] = useState(false);

  // Estados do formulário de nova tarefa
  const [newTaskTitle, setNewTaskTitle] = useState('');
  const [newTaskDescription, setNewTaskDescription] = useState('');
  const [newTaskTime, setNewTaskTime] = useState('');
  const [newTaskPriority, setNewTaskPriority] = useState<'low' | 'medium' | 'high'>('medium');

  /**
   * Função para criar uma nova tarefa
   * Valida os dados e adiciona ao estado global
   */
  const handleAddTask = () => {
    if (!newTaskTitle.trim()) {
      Alert.alert('Erro', 'Por favor, insira um título para a tarefa.');
      return;
    }

    const newTask: Task = {
      id: Date.now().toString() + Math.random().toString(36).substr(2, 9),
      title: newTaskTitle.trim(),
      description: newTaskDescription.trim(),
      startTime: newTaskTime.trim() || undefined,
      isCompleted: false,
      priority: newTaskPriority,
      createdAt: new Date(),
    };

    dispatch({
      type: 'ADD_TASK',
      payload: { day: selectedDay, task: newTask },
    });

    // Limpar formulário e fechar modal
    setNewTaskTitle('');
    setNewTaskDescription('');
    setNewTaskTime('');
    setNewTaskPriority('medium');
    setIsAddModalVisible(false);

    Alert.alert('Sucesso', 'Tarefa adicionada com sucesso!');
  };

  /**
   * Função para alternar status de conclusão da tarefa
   */
  const handleToggleTask = (taskId: string) => {
    dispatch({
      type: 'TOGGLE_TASK',
      payload: { day: selectedDay, taskId },
    });
  };

  /**
   * Função para deletar uma tarefa
   */
  const handleDeleteTask = (taskId: string) => {
    Alert.alert(
      'Confirmar Exclusão',
      'Tem certeza que deseja excluir esta tarefa?',
      [
        { text: 'Cancelar', style: 'cancel' },
        {
          text: 'Excluir',
          style: 'destructive',
          onPress: () => {
            dispatch({
              type: 'DELETE_TASK',
              payload: { day: selectedDay, taskId },
            });
          },
        },
      ]
    );
  };

  /**
   * Função para editar uma tarefa
   */
  const handleEditTask = (taskId: string, updates: Partial<Task>) => {
    dispatch({
      type: 'EDIT_TASK',
      payload: { day: selectedDay, taskId, updates },
    });
  };

  // Obter tarefas do dia selecionado
  const todaysTasks = weeklyTasks[selectedDay] || [];

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar backgroundColor="#667eea" barStyle="light-content" />
      
      {/* Header com gradiente */}
      <LinearGradient
        colors={['#667eea', '#764ba2']}
        style={styles.header}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 0 }}
      >
        <Text style={styles.headerTitle}>Organizador Semanal Pro</Text>
        <Text style={styles.headerSubtitle}>Sua produtividade em foco</Text>
      </LinearGradient>

      {/* Navegação por Tabs */}
      <View style={styles.tabBar}>
        <TouchableOpacity
          style={[styles.tab, activeTab === 'tasks' && styles.activeTab]}
          onPress={() => setActiveTab('tasks')}
        >
          <SimpleIcon 
            name="list-outline" 
            size={24} 
            color={activeTab === 'tasks' ? '#667eea' : '#9E9E9E'} 
          />
          <Text style={[styles.tabText, activeTab === 'tasks' && styles.activeTabText]}>
            Rotina
          </Text>
        </TouchableOpacity>
        
        <TouchableOpacity
          style={[styles.tab, activeTab === 'dashboard' && styles.activeTab]}
          onPress={() => setActiveTab('dashboard')}
        >
          <SimpleIcon 
            name="analytics-outline" 
            size={24} 
            color={activeTab === 'dashboard' ? '#667eea' : '#9E9E9E'} 
          />
          <Text style={[styles.tabText, activeTab === 'dashboard' && styles.activeTabText]}>
            Dashboard
          </Text>
        </TouchableOpacity>
      </View>

      {/* Conteúdo Principal */}
      {activeTab === 'tasks' ? (
        <View style={styles.tasksContainer}>
          {/* Seletor de Dias */}
          <DaySelector
            selectedDay={selectedDay}
            onDaySelect={setSelectedDay}
            weeklyTasks={weeklyTasks}
          />

          {/* Dica de Organização */}
          <OrganizationTip />

          {/* Lista de Tarefas */}
          <View style={styles.tasksHeader}>
            <Text style={styles.tasksTitle}>
              Tarefas - {WEEK_DAYS_DISPLAY[selectedDay as WeekDay]}
            </Text>
            <Text style={styles.tasksCount}>
              {todaysTasks.filter((t: Task) => t.isCompleted).length}/{todaysTasks.length}
            </Text>
          </View>

          <ScrollView style={styles.tasksList} showsVerticalScrollIndicator={false}>
            {todaysTasks.length === 0 ? (
              <View style={styles.emptyState}>
                <SimpleIcon name="calendar-outline" size={48} color="#E0E0E0" />
                <Text style={styles.emptyStateText}>Nenhuma tarefa para hoje</Text>
                <Text style={styles.emptyStateSubtext}>
                  Toque no botão + para adicionar uma nova tarefa
                </Text>
              </View>
            ) : (
              todaysTasks.map((task: Task) => (
                <TaskItem
                  key={task.id}
                  task={task}
                  onToggle={() => handleToggleTask(task.id)}
                  onDelete={() => handleDeleteTask(task.id)}
                  onEdit={(updates: Partial<Task>) => handleEditTask(task.id, updates)}
                />
              ))
            )}
          </ScrollView>

          {/* Botão de Adicionar Tarefa */}
          <TouchableOpacity
            style={styles.addButton}
            onPress={() => setIsAddModalVisible(true)}
          >
            <LinearGradient
              colors={['#4CAF50', '#45a049']}
              style={styles.addButtonGradient}
            >
              <SimpleIcon name="add" size={24} color="#FFFFFF" />
            </LinearGradient>
          </TouchableOpacity>
        </View>
      ) : (
        <Dashboard weeklyTasks={weeklyTasks} />
      )}

      {/* Modal para Adicionar Nova Tarefa */}
      <Modal
        visible={isAddModalVisible}
        animationType="slide"
        transparent
        onRequestClose={() => setIsAddModalVisible(false)}
      >
        <View style={styles.modalOverlay}>
          <View style={styles.modalContainer}>
            <View style={styles.modalHeader}>
              <Text style={styles.modalTitle}>Nova Tarefa</Text>
              <TouchableOpacity
                onPress={() => setIsAddModalVisible(false)}
                style={styles.modalCloseButton}
              >
                <SimpleIcon name="close" size={24} color="#666" />
              </TouchableOpacity>
            </View>

            <ScrollView style={styles.modalContent}>
              <View style={styles.inputGroup}>
                <Text style={styles.inputLabel}>Título *</Text>
                <TextInput
                  style={styles.textInput}
                  placeholder="Ex: Reunião de equipe"
                  value={newTaskTitle}
                  onChangeText={setNewTaskTitle}
                  maxLength={50}
                />
              </View>

              <View style={styles.inputGroup}>
                <Text style={styles.inputLabel}>Descrição</Text>
                <TextInput
                  style={[styles.textInput, styles.textAreaInput]}
                  placeholder="Detalhes adicionais da tarefa..."
                  value={newTaskDescription}
                  onChangeText={setNewTaskDescription}
                  multiline
                  maxLength={200}
                />
              </View>

              <View style={styles.inputGroup}>
                <Text style={styles.inputLabel}>Horário (opcional)</Text>
                <TextInput
                  style={styles.textInput}
                  placeholder="Ex: 09:00"
                  value={newTaskTime}
                  onChangeText={setNewTaskTime}
                />
              </View>

              <View style={styles.inputGroup}>
                <Text style={styles.inputLabel}>Prioridade</Text>
                <View style={styles.prioritySelector}>
                  {(['low', 'medium', 'high'] as const).map((priority) => (
                    <TouchableOpacity
                      key={priority}
                      style={[
                        styles.priorityButton,
                        newTaskPriority === priority && styles.priorityButtonSelected,
                      ]}
                      onPress={() => setNewTaskPriority(priority)}
                    >
                      <Text
                        style={[
                          styles.priorityButtonText,
                          newTaskPriority === priority && styles.priorityButtonTextSelected,
                        ]}
                      >
                        {priority === 'low' ? 'Baixa' : 
                         priority === 'medium' ? 'Média' : 'Alta'}
                      </Text>
                    </TouchableOpacity>
                  ))}
                </View>
              </View>
            </ScrollView>

            <View style={styles.modalActions}>
              <TouchableOpacity
                style={styles.cancelButton}
                onPress={() => setIsAddModalVisible(false)}
              >
                <Text style={styles.cancelButtonText}>Cancelar</Text>
              </TouchableOpacity>
              <TouchableOpacity
                style={styles.createButton}
                onPress={handleAddTask}
              >
                <LinearGradient
                  colors={['#4CAF50', '#45a049']}
                  style={styles.createButtonGradient}
                >
                  <Text style={styles.createButtonText}>Criar Tarefa</Text>
                </LinearGradient>
              </TouchableOpacity>
            </View>
          </View>
        </View>
      </Modal>
    </SafeAreaView>
  );
};

// ==================== ESTILOS ====================

const { width } = Dimensions.get('window');

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F5F7FA',
  },
  
  // Header Styles
  header: {
    paddingHorizontal: 20,
    paddingVertical: 20,
    paddingTop: 10,
  },
  headerTitle: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#FFFFFF',
    marginBottom: 4,
  },
  headerSubtitle: {
    fontSize: 14,
    color: '#E8EAF0',
    opacity: 0.9,
  },

  // Tab Bar Styles
  tabBar: {
    flexDirection: 'row',
    backgroundColor: '#FFFFFF',
    borderBottomWidth: 1,
    borderBottomColor: '#E0E0E0',
  },
  tab: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 16,
    gap: 8,
  },
  activeTab: {
    borderBottomWidth: 3,
    borderBottomColor: '#667eea',
  },
  tabText: {
    fontSize: 14,
    fontWeight: '500',
    color: '#9E9E9E',
  },
  activeTabText: {
    color: '#667eea',
    fontWeight: '600',
  },

  // Tasks Container
  tasksContainer: {
    flex: 1,
    backgroundColor: '#F5F7FA',
  },

  // Day Selector Styles
  daySelector: {
    backgroundColor: '#FFFFFF',
    paddingVertical: 16,
    borderBottomWidth: 1,
    borderBottomColor: '#E0E0E0',
  },
  dayButton: {
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 16,
    paddingVertical: 12,
    marginHorizontal: 4,
    borderRadius: 12,
    minWidth: 60,
  },
  dayButtonSelected: {
    backgroundColor: '#667eea',
    shadowColor: '#667eea',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.3,
    shadowRadius: 4,
    elevation: 4,
  },
  dayButtonText: {
    fontSize: 12,
    fontWeight: '600',
    color: '#666',
    marginBottom: 4,
  },
  dayButtonTextSelected: {
    color: '#FFFFFF',
  },
  dayProgress: {
    width: 30,
    height: 3,
    backgroundColor: '#E0E0E0',
    borderRadius: 2,
    marginBottom: 4,
    overflow: 'hidden',
  },
  dayProgressBar: {
    height: '100%',
    backgroundColor: '#4CAF50',
    borderRadius: 2,
  },
  dayTaskCount: {
    fontSize: 10,
    color: '#999',
    fontWeight: '500',
  },

  // Organization Tip Styles
  tipCard: {
    backgroundColor: '#FFFFFF',
    margin: 16,
    padding: 16,
    borderRadius: 12,
    borderLeftWidth: 4,
    borderLeftColor: '#FFB74D',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 3,
    elevation: 2,
  },
  tipHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 8,
  },
  tipTitle: {
    fontSize: 14,
    fontWeight: '600',
    color: '#333',
    marginLeft: 8,
  },
  tipText: {
    fontSize: 13,
    color: '#666',
    lineHeight: 18,
    fontStyle: 'italic',
  },

  // Tasks List Styles
  tasksHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingVertical: 16,
  },
  tasksTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: '#333',
  },
  tasksCount: {
    fontSize: 14,
    color: '#667eea',
    fontWeight: '500',
    backgroundColor: '#F0F2FF',
    paddingHorizontal: 12,
    paddingVertical: 4,
    borderRadius: 12,
  },
  tasksList: {
    flex: 1,
    paddingHorizontal: 16,
  },

  // Task Item Styles
  taskItem: {
    backgroundColor: '#FFFFFF',
    marginBottom: 8,
    padding: 16,
    borderRadius: 12,
    flexDirection: 'row',
    alignItems: 'flex-start',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 2,
    elevation: 2,
  },
  taskCompleted: {
    opacity: 0.7,
    backgroundColor: '#F8F9FA',
  },
  taskCheckbox: {
    marginRight: 12,
    marginTop: 2,
  },
  taskContent: {
    flex: 1,
  },
  taskHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 4,
  },
  taskTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: '#333',
    flex: 1,
  },
  taskTitleCompleted: {
    textDecorationLine: 'line-through',
    color: '#999',
  },
  priorityBadge: {
    width: 8,
    height: 8,
    borderRadius: 4,
    marginLeft: 8,
  },
  taskDescription: {
    fontSize: 14,
    color: '#666',
    lineHeight: 18,
    marginBottom: 4,
  },
  taskDescriptionCompleted: {
    textDecorationLine: 'line-through',
    color: '#999',
  },
  taskTime: {
    fontSize: 12,
    color: '#9E9E9E',
    flexDirection: 'row',
    alignItems: 'center',
  },
  taskActions: {
    flexDirection: 'row',
    alignItems: 'center',
    marginLeft: 8,
  },
  actionButton: {
    padding: 8,
    marginLeft: 4,
  },

  // Edit Task Styles
  editContainer: {
    flex: 1,
  },
  editInput: {
    borderWidth: 1,
    borderColor: '#E0E0E0',
    borderRadius: 8,
    padding: 12,
    fontSize: 14,
    marginBottom: 8,
    backgroundColor: '#FAFAFA',
  },
  editInputMulti: {
    height: 60,
    textAlignVertical: 'top',
  },
  editActions: {
    flexDirection: 'row',
    justifyContent: 'flex-end',
    gap: 8,
  },
  saveButton: {
    backgroundColor: '#4CAF50',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 6,
  },
  cancelButton: {
    backgroundColor: '#FF5722',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 6,
  },

  // Empty State
  emptyState: {
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 60,
  },
  emptyStateText: {
    fontSize: 18,
    fontWeight: '500',
    color: '#666',
    marginTop: 16,
    marginBottom: 8,
  },
  emptyStateSubtext: {
    fontSize: 14,
    color: '#999',
    textAlign: 'center',
    paddingHorizontal: 40,
  },

  // Add Button
  addButton: {
    position: 'absolute',
    bottom: 20,
    right: 20,
    width: 56,
    height: 56,
    borderRadius: 28,
    shadowColor: '#4CAF50',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 8,
  },
  addButtonGradient: {
    width: '100%',
    height: '100%',
    borderRadius: 28,
    alignItems: 'center',
    justifyContent: 'center',
  },

  // Dashboard Styles
  dashboard: {
    flex: 1,
    backgroundColor: '#F5F7FA',
  },
  progressCard: {
    margin: 16,
    borderRadius: 16,
    overflow: 'hidden',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 4,
  },
  progressCardGradient: {
    padding: 24,
    alignItems: 'center',
  },
  progressTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: '#FFFFFF',
    marginBottom: 20,
  },
  progressCircleContainer: {
    alignItems: 'center',
    marginBottom: 16,
  },
  progressCircle: {
    width: 120,
    height: 120,
    borderRadius: 60,
    backgroundColor: 'rgba(255,255,255,0.2)',
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 8,
    borderColor: 'rgba(255,255,255,0.3)',
  },
  progressPercentage: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#FFFFFF',
  },
  progressSubtitle: {
    fontSize: 12,
    color: '#FFFFFF',
    opacity: 0.8,
  },
  progressStats: {
    fontSize: 14,
    color: '#FFFFFF',
    opacity: 0.9,
  },

  // Consistency Card
  consistencyCard: {
    backgroundColor: '#FFFFFF',
    marginHorizontal: 16,
    marginBottom: 16,
    padding: 20,
    borderRadius: 16,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  cardTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: '#333',
    marginBottom: 16,
  },
  consistencyGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
  },
  consistencyItem: {
    alignItems: 'center',
    width: '13%',
    marginBottom: 16,
  },
  consistencyDay: {
    fontSize: 10,
    color: '#666',
    marginTop: 4,
    fontWeight: '500',
  },
  consistencyRate: {
    fontSize: 9,
    color: '#999',
    marginTop: 2,
  },

  // Insights Card
  insightsCard: {
    backgroundColor: '#FFFFFF',
    marginHorizontal: 16,
    marginBottom: 20,
    padding: 20,
    borderRadius: 16,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  insightItem: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 12,
  },
  insightText: {
    fontSize: 14,
    color: '#666',
    marginLeft: 12,
    flex: 1,
  },

  // Modal Styles
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.5)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  modalContainer: {
    backgroundColor: '#FFFFFF',
    width: width - 32,
    maxHeight: '80%',
    borderRadius: 16,
    overflow: 'hidden',
  },
  modalHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: 20,
    borderBottomWidth: 1,
    borderBottomColor: '#E0E0E0',
  },
  modalTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: '#333',
  },
  modalCloseButton: {
    padding: 4,
  },
  modalContent: {
    padding: 20,
  },
  inputGroup: {
    marginBottom: 16,
  },
  inputLabel: {
    fontSize: 14,
    fontWeight: '500',
    color: '#333',
    marginBottom: 8,
  },
  textInput: {
    borderWidth: 1,
    borderColor: '#E0E0E0',
    borderRadius: 8,
    padding: 12,
    fontSize: 16,
    backgroundColor: '#FAFAFA',
  },
  textAreaInput: {
    height: 80,
    textAlignVertical: 'top',
  },
  prioritySelector: {
    flexDirection: 'row',
    gap: 8,
  },
  priorityButton: {
    flex: 1,
    padding: 12,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: '#E0E0E0',
    alignItems: 'center',
  },
  priorityButtonSelected: {
    backgroundColor: '#667eea',
    borderColor: '#667eea',
  },
  priorityButtonText: {
    fontSize: 14,
    color: '#666',
  },
  priorityButtonTextSelected: {
    color: '#FFFFFF',
    fontWeight: '500',
  },
  modalActions: {
    flexDirection: 'row',
    padding: 20,
    gap: 12,
  },
  createButton: {
    flex: 2,
    borderRadius: 8,
    overflow: 'hidden',
  },
  createButtonGradient: {
    padding: 14,
    alignItems: 'center',
  },
  createButtonText: {
    fontSize: 16,
    fontWeight: '600',
    color: '#FFFFFF',
  },
  cancelButtonText: {
    fontSize: 16,
    fontWeight: '500',
    color: '#666',
  },
});

export default App;
