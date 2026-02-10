import React, { useState, useEffect, useCallback } from 'react';

import { DragDropContext, Droppable, Draggable } from '@hello-pangea/dnd';

import {
  Box,
  CssBaseline,
  Toolbar,
  Typography,
  Drawer,
  List,
  ListItem,
  ListItemIcon,
  ListItemText,
  Container,
  Grid,
  Paper,
  TextField,
  Button,
  Select,
  MenuItem,
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableRow,
  Chip,
  Alert,
  Snackbar,
  ThemeProvider,
  createTheme,
  Card,
  CardContent,
  Divider,
  IconButton,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  InputAdornment,
  Tooltip as MuiTooltip,
  Avatar,
  Link,
  Badge,
  Breadcrumbs,
  LinearProgress,
  CircularProgress,
} from '@mui/material';

import useMediaQuery from '@mui/material/useMediaQuery';
import TablePagination from '@mui/material/TablePagination';

import {
  Dashboard as DashIcon,
  AttachMoney,
  Inventory2,
  Delete as DeleteIcon,
  Edit as EditIcon,
  DragIndicator,
  WarningAmber as WarningIcon,
  UploadFile,
  Add as AddIcon,
  Search as SearchIcon,
  Download as DownloadIcon,
  ShoppingCart as SellIcon,
  History as HistoryIcon,
  Logout as LogoutIcon,
  TrendingUp,
  TrendingDown,
  AccountBalanceWallet,
  NotificationsActive as BellIcon,
  CheckCircle as CheckIcon,
  RadioButtonUnchecked as PendingIcon,
  PersonOutline,
  LockOutlined,
  Hub,
  Visibility,
  VisibilityOff,
} from '@mui/icons-material';

import {
  PieChart,
  Pie,
  Cell,
  Tooltip,
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Legend,
} from 'recharts';

// --- TEMA PROFISSIONAL (Enterprise Dark) ---
const theme = createTheme({
  palette: {
    mode: 'dark',
    primary: { main: '#3b82f6' },
    secondary: { main: '#ec4899' },
    warning: { main: '#f59e0b' },
    background: { default: '#0f172a', paper: '#1e293b' },
    text: { primary: '#f8fafc', secondary: '#94a3b8' },
    success: { main: '#10b981' },
    error: { main: '#ef4444' },
  },
  typography: {
    fontFamily: '"Inter", "Segoe UI", "Roboto", sans-serif',
    h4: { fontWeight: 800, letterSpacing: '-0.025em' },
    h5: { fontWeight: 700, letterSpacing: '-0.025em' },
    h6: { fontWeight: 600 },
    subtitle1: { fontWeight: 600, fontSize: '0.95rem' },
    button: { fontWeight: 600, textTransform: 'none', letterSpacing: '0.025em' },
  },
  components: {
    MuiPaper: {
      styleOverrides: {
        root: {
          borderRadius: 12,
          backgroundImage: 'none',
          border: '1px solid rgba(255,255,255,0.05)',
        },
      },
    },
    MuiCard: { styleOverrides: { root: { borderRadius: 12 } } },
    MuiButton: { styleOverrides: { root: { borderRadius: 8 } } },
    MuiOutlinedInput: { styleOverrides: { root: { borderRadius: 8 } } },
    MuiTableCell: {
      styleOverrides: {
        root: { borderBottom: '1px solid rgba(255,255,255,0.05)', fontSize: '0.875rem' },
        head: {
          fontWeight: 700,
          backgroundColor: '#1e293b',
          color: '#cbd5e1',
          textTransform: 'uppercase',
          fontSize: '0.75rem',
          letterSpacing: '0.05em',
        },
      },
    },
  },
});

const drawerWidth = 260;

const COLORS = ['#10b981', '#ef4444', '#3b82f6', '#f59e0b', '#8b5cf6', '#ec4899'];

const formatCurrency = (value) =>
  (Number(value) || 0).toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' });

const CustomTooltip = ({ active, payload, label, total = 0 }) => {
  if (active && payload && payload.length) {
    const valor = Number(payload[0].value) || 0;
    const pct = total ? (valor / total) * 100 : 0;

    return (
      <Paper sx={{ p: 1.5, bgcolor: '#0f172a', borderRadius: 2 }}>
        <Typography variant="caption" sx={{ color: '#cbd5e1' }}>
          {label}
        </Typography>
        <Typography fontWeight="bold">{formatCurrency(valor)}</Typography>
        <Typography variant="caption" sx={{ color: '#94a3b8' }}>
          {pct.toFixed(1)}%
        </Typography>
      </Paper>
    );
  }
  return null;
};

// --- LOGIN ---
function LoginScreen({ onLogin }) {
  const [user, setUser] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);

  const handleLogin = async () => {
    setLoading(true);
    setError('');

    try {
      const res = await fetch('http://127.0.0.1:5000/api/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ user, password }),
      });

      const data = await res.json();

      if (res.ok) onLogin(data.user);
      else setError(data.msg);
    } catch (e) {
      setError('Erro de conexão com o servidor.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <Box
      sx={{
        height: '100vh',
        width: '100vw',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        backgroundImage:
          'linear-gradient(135deg, rgba(15, 23, 42, 0.92) 0%, rgba(15, 23, 42, 0.75) 100%), url(https://images.unsplash.com/photo-1451187580459-43490279c0fa?q=80&w=2072&auto=format&fit=crop)',
        backgroundSize: 'cover',
        backgroundPosition: 'center',
        position: 'relative',
        overflow: 'hidden',
      }}
    >
      <Box
        sx={{
          position: 'absolute',
          top: '10%',
          left: '10%',
          width: 420,
          height: 420,
          background: 'radial-gradient(circle, rgba(59,130,246,0.15) 0%, rgba(0,0,0,0) 70%)',
          pointerEvents: 'none',
        }}
      />
      <Box
        sx={{
          position: 'absolute',
          bottom: '10%',
          right: '10%',
          width: 520,
          height: 520,
          background: 'radial-gradient(circle, rgba(16,185,129,0.12) 0%, rgba(0,0,0,0) 70%)',
          pointerEvents: 'none',
        }}
      />

      <Container maxWidth="xs" sx={{ zIndex: 10 }}>
        <Paper
          elevation={0}
          sx={{
            p: 5,
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            background: 'rgba(30, 41, 59, 0.72)',
            backdropFilter: 'blur(24px) saturate(180%)',
            border: '1px solid rgba(255,255,255,0.10)',
            borderRadius: '24px',
            boxShadow: '0 25px 50px -12px rgba(0,0,0,0.55)',
          }}
        >
          <Box sx={{ mb: 5, textAlign: 'center' }}>
            <Avatar
              sx={{
                width: 64,
                height: 64,
                mb: 2,
                background: 'linear-gradient(135deg, #3b82f6 0%, #2563eb 100%)',
                boxShadow: '0 10px 25px -5px rgba(59, 130, 246, 0.5)',
              }}
            >
              <Hub sx={{ fontSize: 32, color: 'white' }} />
            </Avatar>

            <Typography variant="h4" sx={{ color: '#fff', lineHeight: 1 }}>
              NEXUS <span style={{ color: '#60a5fa', fontWeight: 300 }}>ERP</span>
            </Typography>

            <Typography
              variant="caption"
              sx={{
                color: '#94a3b8',
                letterSpacing: 2,
                textTransform: 'uppercase',
                mt: 1,
                display: 'block',
              }}
            >
              Enterprise Solutions
            </Typography>
          </Box>

          <Box sx={{ width: '100%' }}>
            <TextField
              fullWidth
              placeholder="Nome de Usuário"
              variant="outlined"
              value={user}
              onChange={(e) => setUser(e.target.value)}
              InputProps={{
                startAdornment: (
                  <InputAdornment position="start">
                    <PersonOutline sx={{ color: '#94a3b8' }} />
                  </InputAdornment>
                ),
                sx: {
                  bgcolor: 'rgba(15, 23, 42, 0.6)',
                  color: 'white',
                  borderRadius: '12px',
                  height: '56px',
                  '& fieldset': { borderColor: 'rgba(255,255,255,0.1) !important' },
                  '&:hover fieldset': { borderColor: 'rgba(255,255,255,0.2) !important' },
                  '&.Mui-focused fieldset': {
                    borderColor: '#3b82f6 !important',
                    borderWidth: '1px !important',
                  },
                },
              }}
              sx={{ mb: 2.5 }}
            />

            <TextField
              fullWidth
              placeholder="Sua Senha"
              type={showPassword ? 'text' : 'password'}
              variant="outlined"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              InputProps={{
                startAdornment: (
                  <InputAdornment position="start">
                    <LockOutlined sx={{ color: '#94a3b8' }} />
                  </InputAdornment>
                ),
                endAdornment: (
                  <InputAdornment position="end">
                    <IconButton onClick={() => setShowPassword(!showPassword)} sx={{ color: '#94a3b8' }}>
                      {showPassword ? <VisibilityOff /> : <Visibility />}
                    </IconButton>
                  </InputAdornment>
                ),
                sx: {
                  bgcolor: 'rgba(15, 23, 42, 0.6)',
                  color: 'white',
                  borderRadius: '12px',
                  height: '56px',
                  '& fieldset': { borderColor: 'rgba(255,255,255,0.1) !important' },
                  '&:hover fieldset': { borderColor: 'rgba(255,255,255,0.2) !important' },
                  '&.Mui-focused fieldset': {
                    borderColor: '#3b82f6 !important',
                    borderWidth: '1px !important',
                  },
                },
              }}
              sx={{ mb: 3 }}
            />

            {error && (
              <Alert
                severity="error"
                variant="filled"
                sx={{ mb: 3, borderRadius: 2, bgcolor: 'rgba(239, 68, 68, 0.92)' }}
              >
                {error}
              </Alert>
            )}

            <Button
              fullWidth
              variant="contained"
              size="large"
              disabled={loading}
              onClick={handleLogin}
              sx={{
                height: '56px',
                fontSize: '1rem',
                borderRadius: '12px',
                background: 'linear-gradient(to right, #3b82f6, #2563eb)',
                boxShadow: '0 10px 25px -5px rgba(59, 130, 246, 0.4)',
                transition: 'all 0.3s ease',
                letterSpacing: '0.05em',
                '&:hover': {
                  background: 'linear-gradient(to right, #2563eb, #1d4ed8)',
                  boxShadow: '0 20px 25px -5px rgba(59, 130, 246, 0.5)',
                  transform: 'translateY(-1px)',
                },
              }}
            >
              {loading ? <CircularProgress size={24} /> : 'ENTRAR NO SISTEMA'}
            </Button>

            <Box sx={{ display: 'flex', justifyContent: 'space-between', width: '100%', mt: 4, px: 1 }}>
              <Link href="#" underline="hover" sx={{ color: '#94a3b8', fontSize: '0.85rem', '&:hover': { color: '#fff' } }}>
                Esqueceu a senha?
              </Link>
              <Link href="#" underline="hover" sx={{ color: '#94a3b8', fontSize: '0.85rem', '&:hover': { color: '#fff' } }}>
                Ajuda
              </Link>
            </Box>

            <Box sx={{ mt: 5, width: '100%', textAlign: 'center', opacity: 0.55 }}>
              <Typography variant="caption" sx={{ color: '#64748b', mb: 1, display: 'block' }}>
                ACESSO RÁPIDO (DEV)
              </Typography>
              <Box sx={{ display: 'flex', justifyContent: 'center', gap: 1 }}>
                <Chip label="admin" size="small" sx={{ bgcolor: 'rgba(255,255,255,0.05)', color: '#94a3b8' }} />
                <Chip label="123" size="small" sx={{ bgcolor: 'rgba(255,255,255,0.05)', color: '#94a3b8' }} />
              </Box>
            </Box>
          </Box>
        </Paper>
      </Container>
    </Box>
  );
}

function App() {
  const isDesktop = useMediaQuery(theme.breakpoints.up('md'));
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const [currentUser, setCurrentUser] = useState(null);
  const [tab, setTab] = useState('dashboard');

  const [erro, setErro] = useState('');
  const [msgSucesso, setMsgSucesso] = useState('');

  const [searchTerm, setSearchTerm] = useState('');
  const [filtroCategoria, setFiltroCategoria] = useState('todos');

  const [page, setPage] = useState(0);
  const [rowsPerPage, setRowsPerPage] = useState(10);

  const [financas, setFinancas] = useState({ saldo: 0, transacoes: [] });
  const [estoque, setEstoque] = useState({ lista: [], kpis: { total_itens: 0, valor_estoque: 0 } });

  const [dadosBarra, setDadosBarra] = useState([]);
  const [dadosPizzaCategoria, setDadosPizzaCategoria] = useState([]);

  const [kpiFinanceiro, setKpiFinanceiro] = useState({ receita: 0, despesa: 0 });
  const [alertasVencimento, setAlertasVencimento] = useState([]);

  const [formFin, setFormFin] = useState({
    descricao: '',
    valor: '',
    tipo: 'entrada',
    vencimento: '',
    status: 'pendente',
  });

  const [formProd, setFormProd] = useState({
    nome: '',
    categoria: '',
    qtd: '',
    preco: '',
  });

  const [openNewFin, setOpenNewFin] = useState(false);
  const [openNewProd, setOpenNewProd] = useState(false);

  const [openEditFin, setOpenEditFin] = useState(false);
  const [editItemFin, setEditItemFin] = useState({
    id: null,
    descricao: '',
    valor: '',
    tipo: 'entrada',
    vencimento: '',
    status: 'pendente',
  });

  const [openEditProd, setOpenEditProd] = useState(false);
  const [editItemProd, setEditItemProd] = useState({
    id: null,
    nome: '',
    categoria: '',
    qtd: '',
    preco: '',
  });

  const [openSellModal, setOpenSellModal] = useState(false);
  const [sellItem, setSellItem] = useState(null);
  const [sellQty, setSellQty] = useState(1);

  const [openHistoryModal, setOpenHistoryModal] = useState(false);
  const [historyData, setHistoryData] = useState([]);
  const [historyTitle, setHistoryTitle] = useState('');

  const hoje = new Date().toLocaleDateString('pt-BR');

  useEffect(() => {
    if (isDesktop) setSidebarOpen(false);
  }, [isDesktop]);

  useEffect(() => {
    setPage(0);
  }, [searchTerm]);

  const carregarDados = useCallback(async () => {
    try {
      const t = Date.now();

      const [resFin, resEst] = await Promise.all([
        fetch(`http://127.0.0.1:5000/api/financas?t=${t}`),
        fetch(`http://127.0.0.1:5000/api/produtos?t=${t}`),
      ]);

      const dFin = await resFin.json();
      const dEst = await resEst.json();

      setFinancas(dFin);
      setEstoque(dEst);

      const receita = (dFin.transacoes || [])
        .filter((x) => x.tipo === 'entrada' && x.status === 'pago')
        .reduce((acc, x) => acc + (Number(x.valor) || 0), 0);

      const despesa = (dFin.transacoes || [])
        .filter((x) => x.tipo === 'saida' && x.status === 'pago')
        .reduce((acc, x) => acc + (Number(x.valor) || 0), 0);

      setKpiFinanceiro({ receita, despesa });

      setDadosBarra(
        (dFin.transacoes || [])
          .slice(0, 7)
          .reverse()
          .map((x) => ({
            name: (x.descricao || '').length > 15 ? `${x.descricao.substring(0, 12)}...` : x.descricao,
            valor: Number(x.valor) || 0,
            tipo: x.tipo,
          }))
      );

      const categorias = {};
      (dEst.lista || []).forEach((p) => {
        const cat = p.categoria || 'Geral';
        categorias[cat] = (categorias[cat] || 0) + 1;
      });

      setDadosPizzaCategoria(Object.keys(categorias).map((key) => ({ name: key, value: categorias[key] })));

      const contasVencendoHoje = (dFin.transacoes || []).filter(
        (x) => x.vencimento === hoje && x.status === 'pendente'
      );
      setAlertasVencimento(contasVencendoHoje);
    } catch (e) {
      setErro('Servidor offline');
    }
  }, [hoje]);

  useEffect(() => {
    if (currentUser) carregarDados();
  }, [carregarDados, currentUser]);

  if (!currentUser) {
    return (
      <ThemeProvider theme={theme}>
        <CssBaseline />
        <LoginScreen
          onLogin={(user) => {
            setCurrentUser(user);
            setTab('dashboard');
          }}
        />
      </ThemeProvider>
    );
  }

  const canEditFin = currentUser.cargo === 'admin' || currentUser.cargo === 'financeiro';
  const canViewFin = currentUser.cargo === 'admin' || currentUser.cargo === 'financeiro';

  const canEditEst = currentUser.cargo === 'admin' || currentUser.cargo === 'estoque';
  const canViewEst = currentUser.cargo === 'admin' || currentUser.cargo === 'estoque';

  const filteredEstoque = (estoque.lista || []).filter((p) => {
    const nomeOk = (p.nome || '').toLowerCase().includes(searchTerm.toLowerCase());
    const cat = p.categoria || 'Geral';
    const catOk = filtroCategoria === 'todos' || cat === filtroCategoria;
    return nomeOk && catOk;
  });

  const filteredFinancas = (financas.transacoes || []).filter((t) =>
    (t.descricao || '').toLowerCase().includes(searchTerm.toLowerCase())
  );

  const totalBarra = dadosBarra.reduce((acc, i) => acc + (Number(i.valor) || 0), 0);

  const handleExportReport = () => window.open('http://127.0.0.1:5000/api/exportar/financas', '_blank');
  const handleExportInventory = () => window.open('http://127.0.0.1:5000/api/exportar/estoque', '_blank');

  const handleImport = async (e, type) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const fd = new FormData();
    fd.append('file', file);

    await fetch(`http://127.0.0.1:5000/api/upload/${type}`, { method: 'POST', body: fd });
    await carregarDados();

    setMsgSucesso('Importado!');
    e.target.value = null;
  };

  const handleFinanca = async () => {
    await fetch('http://127.0.0.1:5000/api/financas', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ ...formFin, vencimento: formFin.vencimento || hoje }),
    });

    setOpenNewFin(false);
    await carregarDados();
  };

  const deletarFin = async (id) => {
    if (!window.confirm('Excluir?')) return;
    await fetch(`http://127.0.0.1:5000/api/financas/${id}`, { method: 'DELETE' });
    await carregarDados();
  };

  const salvarEdicaoFin = async () => {
    await fetch(`http://127.0.0.1:5000/api/financas/${editItemFin.id}`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(editItemFin),
    });

    await carregarDados();
    setOpenEditFin(false);
    setMsgSucesso('Atualizado!');
  };

  const toggleStatusFin = async (item) => {
    const novoStatus = item.status === 'pago' ? 'pendente' : 'pago';

    await fetch(`http://127.0.0.1:5000/api/financas/${item.id}`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ ...item, status: novoStatus }),
    });

    await carregarDados();
    setMsgSucesso(novoStatus === 'pago' ? 'Conta Paga!' : 'Marcado como Pendente');
  };

  const handleProduto = async () => {
    await fetch('http://127.0.0.1:5000/api/produtos', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(formProd),
    });

    setOpenNewProd(false);
    await carregarDados();
  };

  const deletarProd = async (id) => {
    if (!window.confirm('Excluir?')) return;
    await fetch(`http://127.0.0.1:5000/api/produtos/${id}`, { method: 'DELETE' });
    await carregarDados();
  };

  const salvarEdicaoProd = async () => {
    await fetch(`http://127.0.0.1:5000/api/produtos/${editItemProd.id}`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(editItemProd),
    });

    await carregarDados();
    setOpenEditProd(false);
    setMsgSucesso('Editado!');
  };

  const handleOnDragEnd = async (result) => {
    if (!result.destination) return;

    const items = Array.from(estoque.lista || []);
    const [reorderedItem] = items.splice(result.source.index, 1);
    items.splice(result.destination.index, 0, reorderedItem);

    setEstoque((prev) => ({ ...prev, lista: items }));

    const idsOrdenados = items.map((item) => item.id);

    await fetch('http://127.0.0.1:5000/api/produtos/reordenar', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(idsOrdenados),
    });
  };

  const handleQuickSale = async () => {
    if (!sellItem) return;

    const qtdVenda = Math.max(Number(sellQty) || 0, 0);
    const qtdAtual = Math.max(Number(sellItem.qtd) || 0, 0);
    const preco = Math.max(Number(sellItem.preco) || 0, 0);

    if (qtdVenda <= 0) return;

    await fetch(`http://127.0.0.1:5000/api/produtos/${sellItem.id}`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ ...sellItem, qtd: Math.max(qtdAtual - qtdVenda, 0) }),
    });

    await fetch('http://127.0.0.1:5000/api/financas', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        descricao: `Venda: ${sellItem.nome}`,
        valor: qtdVenda * preco,
        tipo: 'entrada',
        status: 'pago',
        vencimento: hoje,
      }),
    });

    setOpenSellModal(false);
    await carregarDados();
    setMsgSucesso('Venda Registrada!');
  };

  const tabLabel = tab === 'dashboard' ? 'Visão Geral' : tab === 'financas' ? 'Financeiro' : 'Estoque';

  const changeTab = (newTab) => {
    setTab(newTab);
    if (!isDesktop) setSidebarOpen(false);
  };

  return (
    <ThemeProvider theme={theme}>
      <CssBaseline />

      <Box sx={{ display: 'flex' }}>
        <Drawer
          variant={isDesktop ? 'permanent' : 'temporary'}
          open={isDesktop ? true : sidebarOpen}
          onClose={() => setSidebarOpen(false)}
          ModalProps={{ keepMounted: true }}
          sx={{
            width: drawerWidth,
            flexShrink: 0,
            '& .MuiDrawer-paper': {
              width: drawerWidth,
              boxSizing: 'border-box',
              bgcolor: '#0b1120',
              color: 'white',
              borderRight: '1px solid #1e293b',
            },
          }}
        >
          <Toolbar sx={{ justifyContent: 'center', py: 4, flexDirection: 'column', position: 'relative' }}>
            {!isDesktop && (
              <IconButton
                onClick={() => setSidebarOpen(false)}
                sx={{ position: 'absolute', top: 8, right: 8, color: '#94a3b8' }}
                aria-label="Fechar menu"
              >
                <DragIndicator />
              </IconButton>
            )}

            <Typography variant="overline" color="gray" sx={{ letterSpacing: 3, fontSize: '0.75rem' }}>
              SISTEMA ERP
            </Typography>

            <Typography variant="h5" sx={{ fontWeight: 900, color: '#fff', mt: 1 }}>
              STHEVAN <span style={{ color: '#4fc3f7' }}>VINICIUS</span>
            </Typography>

            <Chip
              avatar={
                <Avatar sx={{ bgcolor: 'rgba(255,255,255,0.2)' }}>
                  <PersonOutline />
                </Avatar>
              }
              label={currentUser.nome}
              color="primary"
              variant="outlined"
              sx={{
                mt: 3,
                color: 'white',
                borderColor: '#334155',
                width: '90%',
                justifyContent: 'flex-start',
              }}
            />
          </Toolbar>

          <List sx={{ px: 2, mt: 2 }}>
            <ListItem
              button
              onClick={() => changeTab('dashboard')}
              sx={{
                borderRadius: 2,
                mb: 1,
                py: 1.5,
                bgcolor: tab === 'dashboard' ? '#3b82f6' : 'transparent',
                color: tab === 'dashboard' ? 'white' : '#94a3b8',
              }}
            >
              <ListItemIcon sx={{ color: 'inherit', minWidth: 40 }}>
                <DashIcon />
              </ListItemIcon>
              <ListItemText primary="Visão Geral" primaryTypographyProps={{ fontWeight: 600 }} />
            </ListItem>

            {canViewFin && (
              <ListItem
                button
                onClick={() => changeTab('financas')}
                sx={{
                  borderRadius: 2,
                  mb: 1,
                  py: 1.5,
                  bgcolor: tab === 'financas' ? '#3b82f6' : 'transparent',
                  color: tab === 'financas' ? 'white' : '#94a3b8',
                }}
              >
                <ListItemIcon sx={{ color: 'inherit', minWidth: 40 }}>
                  <AttachMoney />
                </ListItemIcon>
                <ListItemText primary="Financeiro" primaryTypographyProps={{ fontWeight: 600 }} />
              </ListItem>
            )}

            {canViewEst && (
              <ListItem
                button
                onClick={() => changeTab('estoque')}
                sx={{
                  borderRadius: 2,
                  mb: 1,
                  py: 1.5,
                  bgcolor: tab === 'estoque' ? '#3b82f6' : 'transparent',
                  color: tab === 'estoque' ? 'white' : '#94a3b8',
                }}
              >
                <ListItemIcon sx={{ color: 'inherit', minWidth: 40 }}>
                  <Inventory2 />
                </ListItemIcon>
                <ListItemText primary="Estoque" primaryTypographyProps={{ fontWeight: 600 }} />
              </ListItem>
            )}

            <Divider sx={{ my: 2, bgcolor: '#334155' }} />

            <ListItem button onClick={() => setCurrentUser(null)} sx={{ borderRadius: 2, color: '#ef4444', py: 1.5 }}>
              <ListItemIcon sx={{ color: 'inherit', minWidth: 40 }}>
                <LogoutIcon />
              </ListItemIcon>
              <ListItemText primary="Sair" primaryTypographyProps={{ fontWeight: 600 }} />
            </ListItem>
          </List>
        </Drawer>

        <Box
  component="main"
  sx={{
    flexGrow: 1,
    minWidth: 0,
    height: '100vh',
    overflow: 'auto',
    bgcolor: '#0b1120',
    p: { xs: 2, sm: 2, md: 3, lg: 4 }, // md mais compacto, lg mantém o “premium”
  }}
>

          <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', mb: 2 }}>
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5 }}>
              {!isDesktop && (
                <IconButton onClick={() => setSidebarOpen(true)} sx={{ color: '#94a3b8' }} aria-label="Abrir menu">
                  <DragIndicator />
                </IconButton>
              )}

              <Breadcrumbs sx={{ mb: 0 }}>
                <Typography>Dashboard</Typography>
                <Typography color="primary">{tabLabel}</Typography>
              </Breadcrumbs>
            </Box>

            <Badge color="warning" badgeContent={alertasVencimento.length}>
              <BellIcon sx={{ color: '#94a3b8' }} />
            </Badge>
          </Box>

          {erro && (
            <Alert severity="error" onClose={() => setErro('')} sx={{ mb: 2 }}>
              {erro}
            </Alert>
          )}

          <Snackbar open={!!msgSucesso} autoHideDuration={3000} onClose={() => setMsgSucesso('')}>
            <Alert severity="success" sx={{ width: '100%' }}>
              {msgSucesso}
            </Alert>
          </Snackbar>

          {alertasVencimento.length > 0 && canViewFin && (
            <Alert
              icon={<BellIcon fontSize="inherit" />}
              severity="warning"
              variant="filled"
              sx={{ mb: 3, borderRadius: 2, fontWeight: 'bold' }}
            >
              ATENÇÃO: Você tem {alertasVencimento.length} conta(s) vencendo hoje ({hoje})! Verifique o financeiro.
            </Alert>
          )}

          {/* DASHBOARD */}
          {tab === 'dashboard' && (
            <Container maxWidth={false} disableGutters>
              <Typography variant="h4" gutterBottom sx={{ mb: 4 }}>
                Painel de Controle
              </Typography>

            <Grid container spacing={{ xs: 2, md: 2 }} sx={{ mb: 3 }}>
                <Grid item xs={12} sm={6} md={3}>
                  <Paper
                    sx={{
                      p: 3,
                      background: 'linear-gradient(135deg, #1e293b 0%, #0f172a 100%)',
                      borderLeft: '4px solid #3b82f6',
                    }}
                  >
                    <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 1, color: '#60a5fa' }}>
                      <AccountBalanceWallet fontSize="small" />
                      <Typography variant="caption" fontWeight="bold">
                        SALDO EM CAIXA
                      </Typography>
                    </Box>
                    <Typography variant="h4" sx={{ color: '#fff', fontWeight: 800 }}>
                      {formatCurrency(financas.saldo)}
                    </Typography>
                  </Paper>
                </Grid>

                <Grid item xs={12} sm={6} md={3}>
                  <Paper
                    sx={{
                      p: 3,
                      background: 'linear-gradient(135deg, #1e293b 0%, #0f172a 100%)',
                      borderLeft: '4px solid #10b981',
                    }}
                  >
                    <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 1, color: '#34d399' }}>
                      <TrendingUp fontSize="small" />
                      <Typography variant="caption" fontWeight="bold">
                        RECEITAS (MÊS)
                      </Typography>
                    </Box>
                    <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                      <Typography variant="h4" sx={{ color: '#fff', fontWeight: 800 }}>
                        {formatCurrency(kpiFinanceiro.receita)}
                      </Typography>
                      <TrendingUp sx={{ color: '#10b981' }} />
                    </Box>
                  </Paper>
                </Grid>

                <Grid item xs={12} sm={6} md={3}>
                  <Paper
                    sx={{
                      p: 3,
                      background: 'linear-gradient(135deg, #1e293b 0%, #0f172a 100%)',
                      borderLeft: '4px solid #ef4444',
                    }}
                  >
                    <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 1, color: '#f87171' }}>
                      <TrendingDown fontSize="small" />
                      <Typography variant="caption" fontWeight="bold">
                        DESPESAS (MÊS)
                      </Typography>
                    </Box>
                    <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                      <Typography variant="h4" sx={{ color: '#fff', fontWeight: 800 }}>
                        {formatCurrency(kpiFinanceiro.despesa)}
                      </Typography>
                      <TrendingDown sx={{ color: '#ef4444' }} />
                    </Box>
                  </Paper>
                </Grid>

                <Grid item xs={12} sm={6} md={3}>
                  <Paper
                    sx={{
                      p: 3,
                      background: 'linear-gradient(135deg, #1e293b 0%, #0f172a 100%)',
                      borderLeft: '4px solid #8b5cf6',
                    }}
                  >
                    <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 1, color: '#a78bfa' }}>
                      <Inventory2 fontSize="small" />
                      <Typography variant="caption" fontWeight="bold">
                        VALOR EM ESTOQUE
                      </Typography>
                    </Box>
                    <Typography variant="h4" sx={{ color: '#fff', fontWeight: 800 }}>
                      {formatCurrency(estoque?.kpis?.valor_estoque ?? 0)}
                    </Typography>
                  </Paper>
                </Grid>
              </Grid>

              <Grid container spacing={{ xs: 2, md: 2 }}>
                <Grid item xs={12} md={6}>
                  <Paper sx={{ p: 2.5, height: { xs: 380, md: 420, lg: 480 }, bgcolor: '#1e293b' }}>
                    <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 2 }}>
                      <Typography variant="h6">Fluxo Financeiro</Typography>
                      <Chip label="Tempo Real" size="small" color="primary" variant="outlined" />
                    </Box>

                    <ResponsiveContainer width="100%" height="90%">
                      <BarChart data={dadosBarra} margin={{ top: 10, right: 10, left: 0, bottom: 20 }}>
                        <CartesianGrid stroke="#334155" vertical={false} strokeDasharray="3 3" />
                        <XAxis
                          dataKey="name"
                          stroke="#94a3b8"
                          fontSize={12}
                          angle={-45}
                          textAnchor="end"
                          height={60}
                        />
                        <YAxis stroke="#94a3b8" fontSize={12} />
                        <Tooltip content={<CustomTooltip total={totalBarra} />} />
                        <Bar dataKey="valor" radius={[4, 4, 0, 0]} barSize={35}>
                          {dadosBarra.map((entry, index) => (
                            <Cell key={`cell-${index}`} fill={entry.tipo === 'entrada' ? '#3b82f6' : '#ef4444'} />
                          ))}
                        </Bar>
                      </BarChart>
                    </ResponsiveContainer>
                  </Paper>
                </Grid>

                <Grid item xs={12} md={12}>
                  <Paper sx={{ p: 3, height: 480, bgcolor: '#1e293b' }}>
                    <Typography variant="h6" sx={{ mb: 2 }}>
                      Distribuição de Estoque
                    </Typography>

                    <ResponsiveContainer width="100%" height="90%">
                      <PieChart>
                        <Pie
                          data={dadosPizzaCategoria}
                          cx="50%"
                          cy="50%"
                          innerRadius={90}
                          outerRadius={125}
                          paddingAngle={5}
                          dataKey="value"
                          stroke="none"
                        >
                          {dadosPizzaCategoria.map((e, i) => (
                            <Cell key={i} fill={COLORS[i % COLORS.length]} />
                          ))}
                        </Pie>
                        <Tooltip contentStyle={{ backgroundColor: '#0f172a', borderRadius: 8 }} />
                        <Legend verticalAlign="bottom" height={36} iconType="circle" />
                      </PieChart>
                    </ResponsiveContainer>
                  </Paper>
                </Grid>
              </Grid>
            </Container>
          )}

          {/* FINANCEIRO */}
          {tab === 'financas' && canViewFin && (
            <Container maxWidth={false} disableGutters>
              <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 4, flexWrap: 'wrap', gap: 2 }}>
                <Typography variant="h4">Gestão Financeira</Typography>

                <Box sx={{ gap: 2, display: 'flex', flexWrap: 'wrap' }}>
                  <TextField
                    size="small"
                    placeholder="Buscar..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    InputProps={{
                      startAdornment: (
                        <InputAdornment position="start">
                          <SearchIcon sx={{ color: 'gray' }} />
                        </InputAdornment>
                      ),
                      sx: { bgcolor: '#1e293b', borderRadius: 2 },
                    }}
                  />

                  <Button variant="outlined" onClick={handleExportReport} startIcon={<DownloadIcon />}>
                    Relatório
                  </Button>

                  <Button variant="outlined" component="label" startIcon={<UploadFile />}>
                    Importar
                    <input type="file" hidden onChange={(e) => handleImport(e, 'financas')} />
                  </Button>

                  {canEditFin && (
                    <Button variant="contained" startIcon={<AddIcon />} onClick={() => setOpenNewFin(true)}>
                      Novo
                    </Button>
                  )}
                </Box>
              </Box>

              <Paper sx={{ width: '100%', overflow: 'hidden', bgcolor: '#1e293b' }}>
                <Table>
                  <TableHead>
                    <TableRow>
                      <TableCell>Vencimento</TableCell>
                      <TableCell>Descrição</TableCell>
                      <TableCell>Tipo</TableCell>
                      <TableCell>Status</TableCell>
                      <TableCell align="right">Valor</TableCell>
                      <TableCell align="center">Ações</TableCell>
                    </TableRow>
                  </TableHead>

                  <TableBody>
                    {filteredFinancas
                      .slice(page * rowsPerPage, page * rowsPerPage + rowsPerPage)
                      .map((t) => (
                        <TableRow
                          key={t.id}
                          hover
                          sx={{
                            bgcolor:
                              t.vencimento === hoje && t.status === 'pendente'
                                ? 'rgba(255, 152, 0, 0.10)'
                                : 'inherit',
                            transition: '0.2s',
                            '&:hover': {
                              bgcolor:
                                t.vencimento === hoje && t.status === 'pendente'
                                  ? 'rgba(255, 152, 0, 0.16)'
                                  : 'rgba(59,130,246,0.08)',
                            },
                          }}
                        >
                          <TableCell
                            sx={{
                              color: t.vencimento === hoje && t.status === 'pendente' ? '#ff9800' : '#cbd5e1',
                              fontWeight: t.vencimento === hoje ? 'bold' : 'normal',
                            }}
                          >
                            {t.vencimento || t.data}
                          </TableCell>

                          <TableCell sx={{ color: '#fff' }}>{t.descricao}</TableCell>

                          <TableCell>
                            <Chip label={t.tipo} color={t.tipo === 'entrada' ? 'success' : 'error'} size="small" />
                          </TableCell>

                          <TableCell>
                            <Chip
                              icon={t.status === 'pago' ? <CheckIcon /> : <PendingIcon />}
                              label={t.status === 'pago' ? 'Pago' : 'Pendente'}
                              color={t.status === 'pago' ? 'success' : 'warning'}
                              variant="outlined"
                              size="small"
                              onClick={() => toggleStatusFin(t)}
                              sx={{ cursor: 'pointer' }}
                            />
                          </TableCell>

                          <TableCell align="right" sx={{ color: '#fff' }}>
                            {formatCurrency(t.valor)}
                          </TableCell>

                          <TableCell align="center">
                            {canEditFin && (
                              <>
                                <IconButton
                                  onClick={() => {
                                    setEditItemFin({
                                      id: t.id,
                                      descricao: t.descricao || '',
                                      valor: t.valor ?? '',
                                      tipo: t.tipo || 'entrada',
                                      vencimento: t.vencimento || t.data || '',
                                      status: t.status || 'pendente',
                                    });
                                    setOpenEditFin(true);
                                  }}
                                  sx={{ color: '#3b82f6' }}
                                >
                                  <EditIcon />
                                </IconButton>

                                <IconButton onClick={() => deletarFin(t.id)} sx={{ color: '#ef4444' }}>
                                  <DeleteIcon />
                                </IconButton>
                              </>
                            )}
                          </TableCell>
                        </TableRow>
                      ))}
                  </TableBody>
                </Table>

                <TablePagination
                  component="div"
                  count={filteredFinancas.length}
                  page={page}
                  onPageChange={(e, newPage) => setPage(newPage)}
                  rowsPerPage={rowsPerPage}
                  onRowsPerPageChange={(e) => {
                    setRowsPerPage(+e.target.value);
                    setPage(0);
                  }}
                  rowsPerPageOptions={[5, 10, 20, 50]}
                />
              </Paper>
            </Container>
          )}

          {/* ESTOQUE */}
          {tab === 'estoque' && canViewEst && (
            <Container maxWidth={false} disableGutters>
              <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 4, flexWrap: 'wrap', gap: 2 }}>
                <Typography variant="h4">Estoque & Logística</Typography>

                <Box sx={{ gap: 2, display: 'flex', flexWrap: 'wrap' }}>
                  <TextField
                    size="small"
                    placeholder="Buscar..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    InputProps={{
                      startAdornment: (
                        <InputAdornment position="start">
                          <SearchIcon sx={{ color: 'gray' }} />
                        </InputAdornment>
                      ),
                      sx: { bgcolor: '#1e293b', borderRadius: 2 },
                    }}
                  />

                  <Box sx={{ display: 'flex', gap: 1 }}>
                    <Button onClick={() => setFiltroCategoria('todos')}>Todos</Button>
                    <Button onClick={() => setFiltroCategoria('Obra')}>Obra</Button>
                    <Button onClick={() => setFiltroCategoria('EPI')}>EPI</Button>
                  </Box>

                  <Button variant="outlined" onClick={handleExportInventory} startIcon={<DownloadIcon />}>
                    Exportar
                  </Button>

                  {canEditEst && (
                    <Button variant="outlined" component="label" startIcon={<UploadFile />}>
                      Importar
                      <input type="file" hidden onChange={(e) => handleImport(e, 'estoque')} />
                    </Button>
                  )}

                  {canEditEst && (
                    <Button variant="contained" startIcon={<AddIcon />} onClick={() => setOpenNewProd(true)}>
                      Novo
                    </Button>
                  )}
                </Box>
              </Box>

              <DragDropContext onDragEnd={handleOnDragEnd}>
                <Droppable droppableId="prods" direction="horizontal">
                  {(prov) => (
                    <Grid container spacing={3} {...prov.droppableProps} ref={prov.innerRef}>
                      {filteredEstoque.map((p, i) => (
                        <Draggable key={p.id} draggableId={String(p.id)} index={i} isDragDisabled={!canEditEst}>
                          {(prov2) => (
                            <Grid item xs={12} sm={6} md={4} lg={3} ref={prov2.innerRef} {...prov2.draggableProps}>
                              <Card
                                sx={{
                                  bgcolor: '#1e293b',
                                  borderTop: (Number(p.qtd) || 0) < 5 ? '4px solid #ff9800' : '4px solid #3b82f6',
                                  height: '100%',
                                  display: 'flex',
                                  flexDirection: 'column',
                                  p: 2,
                                  position: 'relative',
                                }}
                              >
                                <Box
                                  {...prov2.dragHandleProps}
                                  sx={{
                                    position: 'absolute',
                                    right: 6,
                                    top: 6,
                                    color: 'gray',
                                    cursor: canEditEst ? 'grab' : 'default',
                                  }}
                                >
                                  <DragIndicator />
                                </Box>

                                <CardContent sx={{ flexGrow: 1, p: 0 }}>
                                  {(Number(p.qtd) || 0) < 5 && (
                                    <Chip
                                      icon={<WarningIcon />}
                                      label="BAIXO ESTOQUE"
                                      size="small"
                                      sx={{
                                        mb: 1,
                                        fontWeight: 'bold',
                                        bgcolor: 'rgba(245, 158, 11, 0.2)',
                                        color: '#fbbf24',
                                      }}
                                    />
                                  )}

                                                                   <Typography
                                    variant="overline"
                                    color="primary"
                                    fontWeight="bold"
                                  >
                                    {p.categoria || 'Geral'}
                                  </Typography>

                                  <Typography variant="h6" sx={{ color: 'white', mb: 1 }}>
                                    {p.nome}
                                  </Typography>

                                  <Divider sx={{ my: 1, bgcolor: '#334155' }} />

                                  <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 1 }}>
                                    <Typography variant="body2" sx={{ color: '#94a3b8' }}>
                                      Unitário
                                    </Typography>
                                    <Typography variant="body1" color="white" fontWeight="bold">
                                      {formatCurrency(p.preco)}
                                    </Typography>
                                  </Box>

                                  <Box
                                    sx={{
                                      display: 'flex',
                                      justifyContent: 'space-between',
                                      alignItems: 'center',
                                      bgcolor: 'rgba(59, 130, 246, 0.1)',
                                      p: 1.5,
                                      borderRadius: 2,
                                    }}
                                  >
                                    <Chip
                                      label={`${p.qtd} un.`}
                                      sx={{
                                        bgcolor: (Number(p.qtd) || 0) < 5 ? '#f59e0b' : '#3b82f6',
                                        color: 'white',
                                        fontWeight: 'bold',
                                      }}
                                      size="small"
                                    />

                                    <Box sx={{ textAlign: 'right' }}>
                                      <Typography variant="caption" display="block" sx={{ color: '#60a5fa', lineHeight: 1 }}>
                                        Total
                                      </Typography>
                                      <Typography variant="h6" sx={{ color: '#fff', fontWeight: 'bold', lineHeight: 1 }}>
                                        {formatCurrency((Number(p.qtd) || 0) * (Number(p.preco) || 0))}
                                      </Typography>
                                    </Box>
                                  </Box>

                                  {/* Barra de progresso (baixo estoque) */}
                                  <Box sx={{ mt: 1 }}>
                                    <LinearProgress
                                      variant="determinate"
                                      value={Math.min(((Number(p.qtd) || 0) / 20) * 100, 100)}
                                      color={(Number(p.qtd) || 0) < 5 ? 'warning' : 'primary'}
                                      sx={{ height: 6, borderRadius: 3 }}
                                    />
                                  </Box>

                                  <Box
                                    sx={{
                                      mt: 2,
                                      display: 'flex',
                                      justifyContent: 'space-between',
                                      borderTop: '1px solid #334155',
                                      pt: 2,
                                    }}
                                  >
                                    <Box sx={{ display: 'flex', gap: 1 }}>
                                      {canEditEst && (
                                        <MuiTooltip title="Venda Rápida">
                                          <IconButton
                                            onClick={() => {
                                              setSellItem(p);
                                              setSellQty(1);
                                              setOpenSellModal(true);
                                            }}
                                            sx={{ color: '#10b981' }}
                                          >
                                            <SellIcon />
                                          </IconButton>
                                        </MuiTooltip>
                                      )}

                                      <MuiTooltip title="Histórico">
                                        <IconButton
                                          onClick={() => {
                                            setHistoryTitle(p.nome);
                                            setHistoryData(
                                              (financas.transacoes || []).filter((t) =>
                                                String(t.descricao || '').includes(p.nome)
                                              )
                                            );
                                            setOpenHistoryModal(true);
                                          }}
                                          sx={{ color: 'white' }}
                                        >
                                          <HistoryIcon />
                                        </IconButton>
                                      </MuiTooltip>
                                    </Box>

                                    {canEditEst && (
                                      <Box>
                                        <IconButton
                                          onClick={() => {
                                            setEditItemProd({
                                              id: p.id,
                                              nome: p.nome ?? '',
                                              categoria: p.categoria ?? '',
                                              qtd: p.qtd ?? '',
                                              preco: p.preco ?? '',
                                            });
                                            setOpenEditProd(true);
                                          }}
                                          sx={{ color: '#3b82f6' }}
                                        >
                                          <EditIcon />
                                        </IconButton>

                                        <IconButton onClick={() => deletarProd(p.id)} sx={{ color: '#ef4444' }}>
                                          <DeleteIcon />
                                        </IconButton>
                                      </Box>
                                    )}
                                  </Box>
                                </CardContent>
                              </Card>
                            </Grid>
                          )}
                        </Draggable>
                      ))}
                      {prov.placeholder}
                    </Grid>
                  )}
                </Droppable>
              </DragDropContext>
            </Container>
          )}

          {/* MODALS */}

          {/* Nova Transação */}
          <Dialog open={openNewFin} onClose={() => setOpenNewFin(false)}>
            <DialogTitle>Nova Transação</DialogTitle>
            <DialogContent>
              <TextField
                autoFocus
                fullWidth
                label="Descrição"
                value={formFin.descricao}
                onChange={(e) => setFormFin({ ...formFin, descricao: e.target.value })}
                margin="dense"
              />

              <Grid container spacing={2} sx={{ mt: 1 }}>
                <Grid item xs={6}>
                  <Select
                    fullWidth
                    value={formFin.tipo}
                    onChange={(e) => setFormFin({ ...formFin, tipo: e.target.value })}
                  >
                    <MenuItem value="entrada">Receita</MenuItem>
                    <MenuItem value="saida">Despesa</MenuItem>
                  </Select>
                </Grid>

                <Grid item xs={6}>
                  <Select
                    fullWidth
                    value={formFin.status}
                    onChange={(e) => setFormFin({ ...formFin, status: e.target.value })}
                  >
                    <MenuItem value="pago">Pago</MenuItem>
                    <MenuItem value="pendente">Pendente</MenuItem>
                  </Select>
                </Grid>
              </Grid>

              <TextField
                fullWidth
                label="Valor (R$)"
                type="number"
                value={formFin.valor}
                onChange={(e) => setFormFin({ ...formFin, valor: e.target.value })}
                sx={{ mt: 2 }}
              />

              <TextField
                fullWidth
                label="Vencimento (DD/MM/AAAA)"
                value={formFin.vencimento}
                onChange={(e) => setFormFin({ ...formFin, vencimento: e.target.value })}
                placeholder={hoje}
                sx={{ mt: 2 }}
              />
            </DialogContent>

            <DialogActions>
              <Button onClick={() => setOpenNewFin(false)}>Cancelar</Button>
              <Button variant="contained" onClick={handleFinanca}>
                Salvar
              </Button>
            </DialogActions>
          </Dialog>

          {/* Novo Produto */}
          <Dialog open={openNewProd} onClose={() => setOpenNewProd(false)}>
            <DialogTitle>Novo Produto</DialogTitle>
            <DialogContent>
              <TextField
                autoFocus
                fullWidth
                label="Nome"
                value={formProd.nome}
                onChange={(e) => setFormProd({ ...formProd, nome: e.target.value })}
              />

              <TextField
                fullWidth
                label="Categoria"
                value={formProd.categoria}
                onChange={(e) => setFormProd({ ...formProd, categoria: e.target.value })}
                sx={{ mt: 2 }}
              />

              <TextField
                fullWidth
                label="Qtd"
                type="number"
                value={formProd.qtd}
                onChange={(e) => setFormProd({ ...formProd, qtd: e.target.value })}
                sx={{ mt: 2 }}
              />

              <TextField
                fullWidth
                label="Preço"
                type="number"
                value={formProd.preco}
                onChange={(e) => setFormProd({ ...formProd, preco: e.target.value })}
                sx={{ mt: 2 }}
              />
            </DialogContent>

            <DialogActions>
              <Button onClick={() => setOpenNewProd(false)}>Cancelar</Button>
              <Button variant="contained" onClick={handleProduto}>
                Salvar
              </Button>
            </DialogActions>
          </Dialog>

          {/* Venda Rápida */}
          <Dialog open={openSellModal} onClose={() => setOpenSellModal(false)}>
            <DialogTitle>Venda Rápida</DialogTitle>
            <DialogContent>
              <Typography>{sellItem?.nome}</Typography>

              <TextField
                fullWidth
                autoFocus
                type="number"
                label="Qtd"
                value={sellQty}
                onChange={(e) => setSellQty(e.target.value)}
                sx={{ mt: 2 }}
              />
            </DialogContent>

            <DialogActions>
              <Button onClick={() => setOpenSellModal(false)}>Cancelar</Button>
              <Button variant="contained" onClick={handleQuickSale}>
                Vender
              </Button>
            </DialogActions>
          </Dialog>

          {/* Histórico */}
          <Dialog open={openHistoryModal} onClose={() => setOpenHistoryModal(false)}>
            <DialogTitle>Histórico: {historyTitle}</DialogTitle>
            <DialogContent>
              {(historyData || []).length === 0 ? (
                <Typography sx={{ color: '#94a3b8' }}>Sem histórico.</Typography>
              ) : (
                (historyData || []).map((h, i) => (
                  <Typography key={i} sx={{ mb: 1 }}>
                    {(h.data || h.vencimento || '')} - {h.descricao} - {formatCurrency(h.valor)}
                  </Typography>
                ))
              )}
            </DialogContent>
            <DialogActions>
              <Button onClick={() => setOpenHistoryModal(false)}>Fechar</Button>
            </DialogActions>
          </Dialog>

          {/* Editar Finança */}
          <Dialog open={openEditFin} onClose={() => setOpenEditFin(false)} maxWidth="sm" fullWidth>
            <DialogTitle>Editar</DialogTitle>
            <DialogContent>
              <TextField
                fullWidth
                label="Descrição"
                value={editItemFin.descricao}
                onChange={(e) => setEditItemFin({ ...editItemFin, descricao: e.target.value })}
                margin="dense"
              />

              <Grid container spacing={2} sx={{ mt: 1 }}>
                <Grid item xs={6}>
                  <Select
                    fullWidth
                    value={editItemFin.tipo}
                    onChange={(e) => setEditItemFin({ ...editItemFin, tipo: e.target.value })}
                  >
                    <MenuItem value="entrada">Receita</MenuItem>
                    <MenuItem value="saida">Despesa</MenuItem>
                  </Select>
                </Grid>

                <Grid item xs={6}>
                  <Select
                    fullWidth
                    value={editItemFin.status}
                    onChange={(e) => setEditItemFin({ ...editItemFin, status: e.target.value })}
                  >
                    <MenuItem value="pago">Pago</MenuItem>
                    <MenuItem value="pendente">Pendente</MenuItem>
                  </Select>
                </Grid>
              </Grid>

              <TextField
                fullWidth
                label="Valor"
                type="number"
                value={editItemFin.valor}
                onChange={(e) => setEditItemFin({ ...editItemFin, valor: e.target.value })}
                sx={{ mt: 2 }}
              />

              <TextField
                fullWidth
                label="Vencimento"
                value={editItemFin.vencimento}
                onChange={(e) => setEditItemFin({ ...editItemFin, vencimento: e.target.value })}
                sx={{ mt: 2 }}
              />
            </DialogContent>

            <DialogActions>
              <Button onClick={() => setOpenEditFin(false)}>Cancelar</Button>
              <Button variant="contained" onClick={salvarEdicaoFin}>
                Salvar
              </Button>
            </DialogActions>
          </Dialog>

          {/* Editar Produto */}
          <Dialog open={openEditProd} onClose={() => setOpenEditProd(false)} maxWidth="sm" fullWidth>
            <DialogTitle>Editar Produto</DialogTitle>
            <DialogContent>
              <TextField
                fullWidth
                label="Nome"
                value={editItemProd.nome}
                onChange={(e) => setEditItemProd({ ...editItemProd, nome: e.target.value })}
              />

              <TextField
                fullWidth
                label="Categoria"
                value={editItemProd.categoria}
                onChange={(e) => setEditItemProd({ ...editItemProd, categoria: e.target.value })}
                sx={{ mt: 2 }}
              />

              <TextField
                fullWidth
                label="Qtd"
                type="number"
                value={editItemProd.qtd}
                onChange={(e) => setEditItemProd({ ...editItemProd, qtd: e.target.value })}
                sx={{ mt: 2 }}
              />

              <TextField
                fullWidth
                label="Preço"
                type="number"
                value={editItemProd.preco}
                onChange={(e) => setEditItemProd({ ...editItemProd, preco: e.target.value })}
                sx={{ mt: 2 }}
              />
            </DialogContent>

            <DialogActions>
              <Button onClick={() => setOpenEditProd(false)}>Cancelar</Button>
              <Button variant="contained" onClick={salvarEdicaoProd}>
                Salvar
              </Button>
            </DialogActions>
          </Dialog>
        </Box>
      </Box>
    </ThemeProvider>
  );
}

export default App;

