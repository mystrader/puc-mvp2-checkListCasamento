<img width="1472" height="376" alt="image" src="https://github.com/user-attachments/assets/208d46cc-bd3f-4f5f-9bad-27146614b819" />

---

## Projeto online checkList Casamentos

> ⚠️ Atualize a página se clicar e aparecer uma página em branco (pode acontecer)

[DEMONSTRAÇÃO SITE ONLINE](https://checklistcasamentos_eunice.surge.sh/)

---

# 👨🏽‍💻 Aluno

- Marcus Henrique Costa da Cunha
- mystrader@gmail.com
- Frontend
- Curso: PUCRIO - Frontend Avançado (FullStackDeveloper)

---

# 💒 Wedding Ceremony System

Sistema de gerenciamento de cerimonial de casamento desenvolvido com React + Vite.

## 📋 Visão Geral

Aplicação front-end para organização e acompanhamento de cerimônias de casamento:

- **Home**: Lista de casamentos cadastrados
- **Dashboard**: Visão geral do casamento selecionado
- **Dados do Casal**: Informações dos noivos e do evento
- **Cerimônia**: Checklist de itens (com persistência!) e programação musical
- **Recepção**: Cronograma horário e fornecedores
- **Relatórios**: Lista de convidados e métricas gerais
- **Detalhes do Convidado**: Página individual com rota dinâmica

## 🎨 Design

- Estilo visual inspirado em **Pixel Art**
- Paleta de cores suave e romântica
- Layout responsivo (mobile, tablet, desktop)
- Animações e feedbacks visuais

## 🚀 Tecnologias

- [React 18](https://react.dev/)
- [Vite](https://vitejs.dev/)
- [React Router v6](https://reactrouter.com/)
- CSS com variáveis customizadas
- localStorage para persistência de dados

## 📁 Estrutura do Projeto

```
src/
├── assets/              # Imagens e recursos estáticos
├── components/          # Componentes reutilizáveis
│   ├── common/          # Button, Card, Modal, Tooltip, etc.
│   └── layout/          # Header, Layout
├── data/                # Dados mockados (JSON)
├── hooks/               # Hooks customizados
├── pages/               # Páginas da aplicação
│   ├── Home/            # Lista de casamentos
│   ├── Dashboard/       # Dashboard do casamento
│   ├── Casal/
│   ├── Cerimonia/
│   ├── Recepcao/
│   ├── Relatorios/
│   ├── ConvidadoDetalhe/
│   └── NotFound/
├── routes/              # Configuração de rotas
└── styles/              # Estilos globais e variáveis
```

## 🔧 Como Instalar

1. Clone o repositório:

```bash
git clone https://github.com/seu-usuario/wedding-ceremony.git
cd wedding-ceremony
```

2. Instale as dependências:

```bash
npm install
```

## ▶️ Como Executar

```bash
npm run dev
```

Acesse: http://localhost:5173

## 📦 Componentes Reutilizáveis

| Componente     | Descrição                             | Páginas                                                 |
| -------------- | ------------------------------------- | ------------------------------------------------------- |
| `Button`       | Botão estilizado com variantes        | Todas                                                   |
| `Card`         | Container com header e body           | Home, Dashboard, Casal, Cerimônia, Recepção, Relatórios |
| `StatusBadge`  | Badge de status (confirmado/pendente) | Home, Dashboard, Cerimônia, Recepção, Relatórios        |
| `Tooltip`      | Dica ao passar o mouse                | Todas                                                   |
| `Modal`        | Janela modal                          | Cerimônia                                               |
| `Loader`       | Indicador de carregamento             | Todas                                                   |
| `EmptyState`   | Estado vazio de listas                | Cerimônia, Recepção, Relatórios                         |
| `ErrorMessage` | Mensagem de erro                      | Todas                                                   |
| `Toast`        | Notificação temporária                | Casal, Cerimônia, Recepção                              |

## 🛣️ Rotas

| Rota                           | Página                | Hooks React Router         |
| ------------------------------ | --------------------- | -------------------------- |
| `/`                            | Lista de Casamentos   | useNavigate                |
| `/casamento/:id`               | Dashboard             | **useParams**, useNavigate |
| `/casamento/:id/casal`         | Dados do Casal        | useParams                  |
| `/casamento/:id/cerimonia`     | Cerimônia             | useParams                  |
| `/casamento/:id/recepcao`      | Recepção              | useParams                  |
| `/casamento/:id/relatorios`    | Relatórios            | useParams                  |
| `/casamento/:id/convidado/:id` | Detalhes do Convidado | **useParams**, useLocation |
| `*`                            | 404 Not Found         | useLocation                |

## 🪝 Hooks do React Router

- **useNavigate**: Navegação programática entre páginas
- **useParams**: Captura parâmetros dinâmicos da URL (ex: `/casamento/:id`)
- **useLocation**: Acessa informações da rota atual

## ✨ Funcionalidades

- ✅ Checklist da cerimônia com persistência (localStorage)
- ✅ Feedback visual em ações (Toast, Loading)
- ✅ Tooltips explicativos em ícones e botões
- ✅ Mensagens de "nenhum item encontrado" (EmptyState)
- ✅ Mensagens de "erro ao carregar dados" (ErrorMessage)
- ✅ Estados de loading com animação (Loader)
- ✅ Layout responsivo (mobile, tablet, desktop)

## 📱 Responsividade

- **Mobile**: < 640px
- **Tablet**: 641px - 1024px
- **Desktop**: > 1024px

## 📄 Licença

Este projeto foi desenvolvido para fins acadêmicos.
