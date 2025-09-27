# Pasta Assets

Esta pasta contém os recursos visuais do aplicativo:

## Ícones Necessários (Dimensões recomendadas):

- **icon.png** - 1024x1024px - Ícone principal do app
- **adaptive-icon.png** - 1024x1024px - Ícone adaptativo para Android
- **splash.png** - 1284x2778px - Tela de splash
- **favicon.png** - 32x32px - Favicon para versão web

## Descrição dos Ícones:

### icon.png & adaptive-icon.png
Devem representar o conceito de organização e produtividade:
- Fundo com gradiente azul/roxo (#667eea → #764ba2)
- Símbolo de lista de tarefas ou calendário
- Design limpo e moderno

### splash.png  
Tela de carregamento com:
- Fundo com o mesmo gradiente do ícone
- Logo centralizado
- Texto "Organizador Semanal Pro" (opcional)

### favicon.png
Versão simplificada do ícone principal para web

## Comando para gerar ícones automaticamente:
```bash
npx expo install expo-app-icon-utils
npx create-expo-app-icon --icon ./assets/icon.png
```

*Nota: Os ícones podem ser criados usando ferramentas como Figma, Canva ou Adobe Illustrator seguindo as diretrizes de design do Material Design (Android) e Human Interface Guidelines (iOS).*
