# 🎬 Roteiro de Apresentação - MVP Front-end

> **Tempo total:** máximo 5 minutos  
> **Projeto:** Wedding Ceremony System

---

## 1️⃣ Objetivo da Aplicação (10-30 segundos)

**O que falar:**

> "Olá! Vou apresentar o Wedding Ceremony System, um sistema de gerenciamento de cerimonial de casamento."
>
> "O sistema permite gerenciar múltiplos casamentos. Você cadastra os eventos, controla convidados, organiza o checklist da cerimônia e o cronograma da recepção."

**O que mostrar:**
- Abrir a página inicial (`/`) com a **lista de casamentos**
- Mostrar que existem 3 casamentos cadastrados

---

## 2️⃣ Componentização (1-2 minutos)

**O que falar:**

> "A aplicação usa React com forte componentização. Vou mostrar 4 componentes reutilizados em várias páginas."

### Componente 1: `Card`
- **Arquivo:** `src/components/common/Card/Card.jsx`
- **Onde mostrar:** Página Home (cards de casamento), Dashboard (cards de status)
- **Falar:** "O Card é usado na listagem de casamentos e no dashboard"

### Componente 2: `Button`
- **Arquivo:** `src/components/common/Button/Button.jsx`
- **Onde mostrar:** Botões "Voltar", "Editar", "Salvar"
- **Falar:** "O Button tem variantes: primary, ghost, success"

### Componente 3: `StatusBadge`
- **Arquivo:** `src/components/common/StatusBadge/StatusBadge.jsx`
- **Onde mostrar:** Badges "Confirmado" e "Pendente" nos cards
- **Falar:** "O StatusBadge indica o status de cada item"

### Componente 4: `Tooltip`
- **Arquivo:** `src/components/common/Tooltip/Tooltip.jsx`
- **Onde mostrar:** Passar mouse sobre qualquer botão
- **Falar:** "Tooltips explicativos em todos os botões"

---

## 3️⃣ React Router e Navegação (30-60 segundos)

**O que falar:**

> "A navegação usa React Router v6. Vou mostrar os 3 hooks obrigatórios."

### Hook 1: `useNavigate`
- **Mostrar:** Clicar em um casamento na Home → navega para `/casamento/1`
- **Falar:** "useNavigate faz a navegação programática"

### Hook 2: `useParams` ⭐ (IMPORTANTE!)
- **Mostrar:**
  1. Clicar no casamento 1 → URL vira `/casamento/1`
  2. Ir em Relatórios → clicar no 👁️ de um convidado
  3. URL vira `/casamento/1/convidado/3`
- **Falar:** "useParams captura os IDs dinâmicos da URL"
- **Arquivo:** `src/pages/Dashboard/Dashboard.jsx` linha com `const { id } = useParams()`

### Hook 3: `useLocation`
- **Mostrar:** Na página de ConvidadoDetalhe, ver o breadcrumb mostrando `location.pathname`
- **Falar:** "useLocation mostra informações da rota atual"

### Rota 404:
- **Mostrar:** Digitar `/pagina-que-nao-existe`
- **Falar:** "Rotas inválidas mostram página 404"

---

## 4️⃣ Usabilidade (30-60 segundos)

**O que falar:**

> "Por fim, os elementos de usabilidade."

### ✅ Checklist que FUNCIONA:
- **Mostrar:** Ir em Cerimônia → clicar nos checkboxes
- **Falar:** "O checklist persiste no localStorage - mesmo atualizando a página, os itens marcados continuam"
- **Demonstrar:** Marcar 2 itens → Atualizar a página (F5) → itens continuam marcados!

### Loading (Loader):
- **Mostrar:** Recarregar qualquer página → ver corações animados
- **Falar:** "Indicador de carregamento com animação"

### Toast de Sucesso:
- **Mostrar:** Marcar item no checklist → ver notificação verde
- **Falar:** "Feedback visual após ações"

### EmptyState:
- **Mostrar:** Em Relatórios, buscar "xyz" (não existe)
- **Falar:** "Mensagem quando não há resultados"

### Responsivo:
- **Mostrar:** Apertar F12 → modo mobile
- **Falar:** "Layout adaptável para celular"

---

## 🎯 Encerramento (10 segundos)

> "Este foi o Wedding Ceremony System com React, Vite e React Router. Obrigado!"

---

## 📋 Checklist Antes de Gravar

- [ ] Projeto rodando: `npm run dev`
- [ ] Limpar localStorage antes (para mostrar checklist zerado): `localStorage.clear()` no console
- [ ] VS Code aberto nos arquivos importantes
- [ ] Cronômetro para não passar de 5 min

---

## 🎯 Fluxo Sugerido (caminho mais rápido)

1. **Home** (`/`) - Mostrar lista de casamentos
2. **Clicar** no casamento "Maria Clara & João Pedro"
3. **Dashboard** (`/casamento/1`) - Mostrar cards, useParams
4. **Cerimônia** - Marcar 2 itens do checklist, F5, mostrar que persiste
5. **Relatórios** - Buscar convidado, clicar no 👁️
6. **ConvidadoDetalhe** (`/casamento/1/convidado/3`) - Mostrar useParams e useLocation
7. **Digitar URL errada** - Mostrar 404
8. **F12 + Mobile** - Mostrar responsivo
9. **Encerrar**

---

## 📝 Rotas do Sistema

| Rota | Página | Hooks |
|------|--------|-------|
| `/` | Lista de Casamentos | useNavigate |
| `/casamento/:id` | Dashboard | **useParams**, useNavigate |
| `/casamento/:id/casal` | Dados do Casal | useParams |
| `/casamento/:id/cerimonia` | Cerimônia | useParams |
| `/casamento/:id/recepcao` | Recepção | useParams |
| `/casamento/:id/relatorios` | Relatórios | useParams |
| `/casamento/:id/convidado/:id` | Detalhe Convidado | **useParams**, useLocation |
| `*` | 404 | useLocation |
