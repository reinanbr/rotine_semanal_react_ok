#!/bin/bash

# Script de Inicialização do Organizador Semanal Pro
# React Native + TypeScript + Expo

echo "🚀 Organizador Semanal Pro - Setup Completo"
echo "=============================================="
echo ""

# Verificar se as dependências estão instaladas
if [ ! -d "node_modules" ]; then
    echo "📦 Instalando dependências..."
    npm install
else
    echo "✅ Dependências já instaladas"
fi

echo ""
echo "🔧 Verificando TypeScript..."
npx tsc --noEmit

if [ $? -eq 0 ]; then
    echo "✅ TypeScript OK - Sem erros de compilação"
else
    echo "❌ Erros encontrados no TypeScript"
    exit 1
fi

echo ""
echo "🎯 Projeto pronto para execução!"
echo ""
echo "📱 Comandos disponíveis:"
echo "  npm start          - Inicia o servidor Expo"
echo "  npm run android    - Executa no Android"
echo "  npm run ios        - Executa no iOS"
echo "  npm run web        - Executa no navegador"
echo "  npm run type-check - Verifica tipos TypeScript"
echo ""
echo "🎨 Para começar:"
echo "1. Execute: npm start"
echo "2. Escaneie o QR Code com o app Expo Go"
echo "3. Ou pressione 'a' para Android / 'i' para iOS"
echo ""
echo "📋 Características do App:"
echo "• Gerenciamento de tarefas por dia da semana"
echo "• Dashboard com estatísticas visuais"
echo "• Sistema de prioridades e conclusão"
echo "• Dicas de organização rotativas"
echo "• Interface moderna com gradientes"
echo "• Tipagem TypeScript 100% estrita"
echo ""
echo "🔧 Especificações Técnicas Implementadas:"
echo "• React Native + Expo"
echo "• TypeScript com tipagem estrita"
echo "• Gradle 9.1.0, Kotlin 2.0.20"
echo "• Android SDK 35, Min SDK 28"
echo "• Componentes funcionais com Hooks"
echo "• Arquitetura de componentes reutilizáveis"
echo ""
echo "Desenvolvido por: Engenheiro React Native Sênior"
echo "==============================================="
