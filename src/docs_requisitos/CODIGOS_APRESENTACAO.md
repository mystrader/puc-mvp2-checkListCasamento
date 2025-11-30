# 📂 Códigos para Apresentação

> Trechos de código organizados conforme o roteiro do vídeo.  
> Use este arquivo como guia para saber **exatamente** o que mostrar.

---

## 📁 ESTRUTURA DE PASTAS (mostrar no VS Code)

```
src/
├── components/          ← Componentes reutilizáveis
│   ├── common/          ← Button, Card, StatusBadge, Tooltip...
│   └── layout/          ← Header, Layout
├── pages/               ← Páginas da aplicação
│   ├── Home/
│   ├── Dashboard/
│   ├── Cerimonia/
│   └── ...
├── routes/              ← Configuração de rotas
├── hooks/               ← Hooks customizados
├── data/                ← JSON mockado
└── styles/              ← CSS global
```

---

## 2️⃣ COMPONENTIZAÇÃO (mostrar 4 componentes)

### Componente 1: Card
**Arquivo:** `src/components/common/Card/Card.jsx`

```jsx
function Card({ 
  children, 
  title,
  subtitle,
  icon,
  variant = 'default',
  hoverable = false,
  onClick,
  className = '',
  headerAction
}) {
  const CardWrapper = onClick ? 'button' : 'article';
  
  return (
    <CardWrapper 
      className={`card card--${variant} ${hoverable ? 'card--hoverable' : ''} ${className}`}
      onClick={onClick}
    >
      {(title || icon || headerAction) && (
        <header className="card__header">
          {icon && <span className="card__icon">{icon}</span>}
          {title && <h3 className="card__title">{title}</h3>}
          {headerAction}
        </header>
      )}
      <div className="card__body">
        {children}
      </div>
    </CardWrapper>
  );
}
```

**Onde é usado:** Home (lista casamentos), Dashboard (cards de status), Cerimônia, Recepção, Relatórios

---

### Componente 2: Button
**Arquivo:** `src/components/common/Button/Button.jsx`

```jsx
function Button({ 
  children, 
  variant = 'primary',  // primary, ghost, success, danger
  size = 'medium',
  disabled = false,
  loading = false,
  onClick,
}) {
  return (
    <button
      className={`btn btn--${variant} btn--${size}`}
      disabled={disabled || loading}
      onClick={onClick}
    >
      {loading && <span className="btn__spinner" />}
      <span className="btn__text">{children}</span>
    </button>
  );
}
```

**Onde é usado:** Todas as páginas (botões Voltar, Editar, Salvar)

---

### Componente 3: StatusBadge
**Arquivo:** `src/components/common/StatusBadge/StatusBadge.jsx`

```jsx
function StatusBadge({ status, size = 'medium' }) {
  const statusConfig = {
    confirmado: { label: 'Confirmado', icon: '✓', className: 'status--success' },
    pendente: { label: 'Pendente', icon: '◷', className: 'status--warning' },
    concluido: { label: 'Concluído', icon: '★', className: 'status--success' },
  };

  const config = statusConfig[status];

  return (
    <span className={`status-badge ${config.className}`}>
      <span className="status-badge__icon">{config.icon}</span>
      <span className="status-badge__label">{config.label}</span>
    </span>
  );
}
```

**Onde é usado:** Home, Dashboard, Cerimônia, Recepção, Relatórios, ConvidadoDetalhe

---

### Componente 4: Tooltip
**Arquivo:** `src/components/common/Tooltip/Tooltip.jsx`

```jsx
function Tooltip({ children, content, position = 'top' }) {
  const [isVisible, setIsVisible] = useState(false);

  return (
    <div 
      className="tooltip-wrapper"
      onMouseEnter={() => setIsVisible(true)}
      onMouseLeave={() => setIsVisible(false)}
    >
      {children}
      {isVisible && content && (
        <div className={`tooltip tooltip--${position}`}>
          {content}
        </div>
      )}
    </div>
  );
}
```

**Onde é usado:** Header (menu), botões de ação em todas as páginas

---

## 3️⃣ REACT ROUTER - ROTAS E HOOKS

### Arquivo de Rotas
**Arquivo:** `src/routes/index.jsx`

```jsx
import { createBrowserRouter } from 'react-router-dom';

const router = createBrowserRouter([
  {
    path: '/',
    element: <Layout />,
    children: [
      { index: true, element: <Home /> },                    // Lista de casamentos
      { path: 'casamento/:id', element: <Dashboard /> },     // Dashboard (useParams)
      { path: 'casamento/:id/casal', element: <Casal /> },
      { path: 'casamento/:id/cerimonia', element: <Cerimonia /> },
      { path: 'casamento/:id/recepcao', element: <Recepcao /> },
      { path: 'casamento/:id/relatorios', element: <Relatorios /> },
      { path: 'casamento/:casamentoId/convidado/:id', element: <ConvidadoDetalhe /> },
      { path: '*', element: <NotFound /> },                  // Rota 404
    ],
  },
]);
```

---

### Hook 1: useNavigate
**Arquivo:** `src/pages/Home/Home.jsx`

```jsx
import { useNavigate } from 'react-router-dom';

function Home() {
  const navigate = useNavigate();

  return (
    <Card 
      hoverable
      onClick={() => navigate(`/casamento/${casamento.id}`)}  // Navegação programática
    >
      {/* conteúdo */}
    </Card>
  );
}
```

**O que falar:** "useNavigate permite navegar programaticamente ao clicar em um card"

---

### Hook 2: useParams ⭐
**Arquivo:** `src/pages/Dashboard/Dashboard.jsx`

```jsx
import { useNavigate, useParams } from 'react-router-dom';

function Dashboard() {
  const navigate = useNavigate();
  const { id } = useParams();  // Captura o :id da URL /casamento/:id

  // Busca o casamento pelo ID da URL
  const casamento = casamentos.find(c => c.id === parseInt(id));

  return (
    // ...
  );
}
```

**O que falar:** "useParams captura o parâmetro dinâmico :id da URL"

---

### Hook 3: useLocation
**Arquivo:** `src/pages/ConvidadoDetalhe/ConvidadoDetalhe.jsx`

```jsx
import { useParams, useNavigate, useLocation } from 'react-router-dom';

function ConvidadoDetalhe() {
  const { casamentoId, id } = useParams();  // Dois parâmetros!
  const navigate = useNavigate();
  const location = useLocation();  // Info da rota atual

  return (
    <p className="convidado-detalhe__breadcrumb">
      Rota atual: <code>{location.pathname}</code>
      {/* Mostra: /casamento/1/convidado/3 */}
    </p>
  );
}
```

**O que falar:** "useLocation dá acesso às informações da rota atual, como o pathname"

---

### Rota 404
**Arquivo:** `src/pages/NotFound/NotFound.jsx`

```jsx
import { useNavigate, useLocation } from 'react-router-dom';

function NotFound() {
  const navigate = useNavigate();
  const location = useLocation();

  return (
    <div className="not-found">
      <h1>404</h1>
      <p>A página <code>{location.pathname}</code> não existe.</p>
      <Button onClick={() => navigate('/')}>
        ← Voltar ao Início
      </Button>
    </div>
  );
}
```

**O que falar:** "A rota '*' captura URLs inválidas e exibe a página 404"

---

## 4️⃣ USABILIDADE

### Checklist com Persistência (localStorage)
**Arquivo:** `src/pages/Cerimonia/Cerimonia.jsx`

```jsx
const CHECKLIST_STORAGE_KEY = 'cerimonia_checklist';

function Cerimonia() {
  const [checklist, setChecklist] = useState([]);

  // Carrega do localStorage ao iniciar
  useEffect(() => {
    if (data?.checklistItems) {
      const saved = localStorage.getItem(CHECKLIST_STORAGE_KEY);
      if (saved) {
        setChecklist(JSON.parse(saved));
      } else {
        setChecklist(data.checklistItems);
      }
    }
  }, [data]);

  // Salva no localStorage sempre que mudar
  useEffect(() => {
    if (checklist.length > 0) {
      localStorage.setItem(CHECKLIST_STORAGE_KEY, JSON.stringify(checklist));
    }
  }, [checklist]);

  // Toggle do checkbox
  const handleToggleItem = (itemId) => {
    setChecklist(prev => prev.map(item =>
      item.id === itemId ? { ...item, concluido: !item.concluido } : item
    ));
  };
}
```

**O que mostrar:** Marcar itens → Atualizar página (F5) → Itens continuam marcados!

---

### Loader (Feedback de Carregamento)
**Arquivo:** `src/components/common/Loader/Loader.jsx`

```jsx
function Loader({ text = 'Carregando...' }) {
  return (
    <div className="loader">
      <div className="loader__hearts">
        <span className="loader__heart">♥</span>
        <span className="loader__heart">♥</span>
        <span className="loader__heart">♥</span>
      </div>
      <p>{text}</p>
    </div>
  );
}
```

---

### Toast (Feedback de Sucesso)
**Arquivo:** `src/components/common/Toast/Toast.jsx`

```jsx
function Toast({ message, type = 'success', isVisible, onClose }) {
  useEffect(() => {
    if (isVisible) {
      const timer = setTimeout(onClose, 3000);
      return () => clearTimeout(timer);
    }
  }, [isVisible]);

  if (!isVisible) return null;

  return (
    <div className={`toast toast--${type}`}>
      <span>{message}</span>
    </div>
  );
}
```

---

### EmptyState (Nenhum item encontrado)
**Arquivo:** `src/components/common/EmptyState/EmptyState.jsx`

```jsx
function EmptyState({ 
  icon = '📭',
  title = 'Nenhum item encontrado',
  description = 'Não há dados para exibir.'
}) {
  return (
    <div className="empty-state">
      <span className="empty-state__icon">{icon}</span>
      <h3>{title}</h3>
      <p>{description}</p>
    </div>
  );
}
```

**O que mostrar:** Em Relatórios, buscar por "xyz" (nome que não existe)

---

## 📋 RESUMO - O QUE MOSTRAR NO VÍDEO

| Seção | Arquivo para abrir | O que falar |
|-------|-------------------|-------------|
| **Estrutura** | Pasta `src/` no VS Code | "Projeto organizado em components, pages, routes, hooks" |
| **Card** | `components/common/Card/Card.jsx` | "Componente reutilizado em 6 páginas diferentes" |
| **Button** | `components/common/Button/Button.jsx` | "Botão com variantes: primary, ghost, success" |
| **StatusBadge** | `components/common/StatusBadge/StatusBadge.jsx` | "Badge que mostra status confirmado/pendente" |
| **Tooltip** | `components/common/Tooltip/Tooltip.jsx` | "Dicas explicativas em todos os botões" |
| **Rotas** | `routes/index.jsx` | "Rotas configuradas com React Router v6" |
| **useParams** | `pages/Dashboard/Dashboard.jsx` (linha 11) | "Captura o ID da URL" |
| **useLocation** | `pages/ConvidadoDetalhe/ConvidadoDetalhe.jsx` (linha 15) | "Acessa informações da rota" |
| **404** | `pages/NotFound/NotFound.jsx` | "Rota * captura URLs inválidas" |
| **Checklist** | `pages/Cerimonia/Cerimonia.jsx` (linhas 20-38) | "Persiste no localStorage" |

---

## 🎯 DICA FINAL

Antes de gravar, deixe estes arquivos **já abertos** no VS Code em abas:
1. `src/routes/index.jsx`
2. `src/components/common/Card/Card.jsx`
3. `src/pages/Dashboard/Dashboard.jsx`
4. `src/pages/Cerimonia/Cerimonia.jsx`
5. `src/pages/ConvidadoDetalhe/ConvidadoDetalhe.jsx`

Assim você alterna rapidamente entre código e navegador! 🚀
