import React, { useState, useEffect } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '../ui/card';
import { Button } from '../ui/button';
import { Input } from '../ui/input';
import { Label } from '../ui/label';
import { Alert } from '../ui/alert';
import { Badge } from '../ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '../ui/tabs';
import { 
  CreditCard, 
  LogOut, 
  Save, 
  CheckCircle, 
  AlertCircle,
  User,
  Settings,
  Edit3,
  DollarSign
} from 'lucide-react';
import axios from 'axios';
import { ComboEditor } from './ComboEditor';

const BACKEND_URL = process.env.REACT_APP_BACKEND_URL;
const API = `${BACKEND_URL}/api`;

export const AdminDashboard = ({ token, onLogout }) => {
  const [pixConfig, setPixConfig] = useState({
    chave_pix: '',
    tipo_chave: 'cpf'
  });
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState({ type: '', text: '' });
  const [isLoading, setIsLoading] = useState(true);

  const tiposChave = [
    { value: 'cpf', label: 'CPF' },
    { value: 'cnpj', label: 'CNPJ' },
    { value: 'telefone', label: 'Telefone' },
    { value: 'email', label: 'E-mail' },
    { value: 'aleatoria', label: 'Chave Aleatória' }
  ];

  // Buscar configuração PIX atual
  useEffect(() => {
    fetchPixConfig();
  }, []);

  const fetchPixConfig = async () => {
    try {
      const response = await axios.get(`${API}/admin/pix`);
      setPixConfig(response.data);
    } catch (error) {
      console.error('Erro ao buscar configuração PIX:', error);
    } finally {
      setIsLoading(false);
    }
  };

  const handleSavePixConfig = async () => {
    setLoading(true);
    setMessage({ type: '', text: '' });

    try {
      const response = await axios.put(`${API}/admin/pix`, pixConfig);
      
      setMessage({ 
        type: 'success', 
        text: response.data.message || 'Chave PIX salva com sucesso!' 
      });
    } catch (error) {
      setMessage({ 
        type: 'error', 
        text: error.response?.data?.detail || 'Erro ao salvar chave PIX' 
      });
    } finally {
      setLoading(false);
    }
  };

  const handleLogout = () => {
    localStorage.removeItem('admin_token');
    localStorage.removeItem('admin_username');
    onLogout();
  };

  const formatChavePix = (chave, tipo) => {
    if (!chave) return '';
    
    switch (tipo) {
      case 'cpf':
        const cpf = chave.replace(/\D/g, '');
        return cpf.replace(/(\d{3})(\d{3})(\d{3})(\d{2})/, '$1.$2.$3-$4');
      case 'cnpj':
        const cnpj = chave.replace(/\D/g, '');
        return cnpj.replace(/(\d{2})(\d{3})(\d{3})(\d{4})(\d{2})/, '$1.$2.$3/$4-$5');
      case 'telefone':
        const tel = chave.replace(/\D/g, '');
        return tel.replace(/(\d{2})(\d{5})(\d{4})/, '($1) $2-$3');
      default:
        return chave;
    }
  };

  const getPlaceholder = (tipo) => {
    switch (tipo) {
      case 'cpf': return '000.000.000-00';
      case 'cnpj': return '00.000.000/0000-00';
      case 'telefone': return '(82) 99999-9999';
      case 'email': return 'oscar@exemplo.com';
      case 'aleatoria': return 'Chave de 32 caracteres';
      default: return 'Digite sua chave PIX';
    }
  };

  if (isLoading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-cyan-500 mx-auto mb-4"></div>
          <p className="text-gray-600">Carregando...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100">
      {/* Header */}
      <div className="bg-white shadow-sm border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center space-x-3">
              <div className="w-8 h-8 bg-gradient-to-r from-cyan-500 to-cyan-600 rounded-lg flex items-center justify-center">
                <Settings className="text-white" size={18} />
              </div>
              <div>
                <h1 className="text-xl font-bold text-gray-900">Admin Dashboard</h1>
                <p className="text-sm text-gray-600">Oscar Indica Turismo</p>
              </div>
            </div>
            
            <div className="flex items-center space-x-4">
              <Badge variant="secondary" className="bg-green-100 text-green-700">
                <User size={14} className="mr-1" />
                {localStorage.getItem('admin_username')}
              </Badge>
              
              <Button
                onClick={handleLogout}
                variant="outline"
                size="sm"
                className="border-gray-300"
              >
                <LogOut size={16} className="mr-2" />
                Sair
              </Button>
            </div>
          </div>
        </div>
      </div>

      {/* Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <Tabs defaultValue="combos" className="space-y-8">
          <TabsList className="grid w-full grid-cols-3 max-w-lg">
            <TabsTrigger value="combos">Editar Combos</TabsTrigger>
            <TabsTrigger value="pix">Configurar PIX</TabsTrigger>
            <TabsTrigger value="info">Informações</TabsTrigger>
          </TabsList>

          {/* Combo Editor */}
          <TabsContent value="combos">
            <ComboEditor />
          </TabsContent>

          {/* PIX Configuration */}
          <TabsContent value="pix">
            <Card className="shadow-lg">
              <CardHeader className="pb-4">
                <div className="flex items-center space-x-3">
                  <div className="w-12 h-12 bg-gradient-to-r from-green-400 to-green-500 rounded-xl flex items-center justify-center">
                    <CreditCard className="text-white" size={24} />
                  </div>
                  <div>
                    <CardTitle className="text-2xl text-gray-900">
                      Configuração PIX
                    </CardTitle>
                    <p className="text-gray-600">
                      Gerencie sua chave PIX para receber pagamentos
                    </p>
                  </div>
                </div>
              </CardHeader>

              <CardContent className="space-y-6">
                {message.text && (
                  <Alert className={`${
                    message.type === 'success' 
                      ? 'border-green-200 bg-green-50 text-green-800' 
                      : 'border-red-200 bg-red-50 text-red-800'
                  }`}>
                    {message.type === 'success' ? (
                      <CheckCircle size={16} />
                    ) : (
                      <AlertCircle size={16} />
                    )}
                    {message.text}
                  </Alert>
                )}

                <div className="grid md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <Label htmlFor="tipo_chave" className="text-gray-700 font-medium">
                      Tipo de Chave PIX
                    </Label>
                    <select
                      id="tipo_chave"
                      value={pixConfig.tipo_chave}
                      onChange={(e) => setPixConfig({
                        ...pixConfig,
                        tipo_chave: e.target.value,
                        chave_pix: '' // Limpar chave ao mudar tipo
                      })}
                      className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-cyan-500"
                    >
                      {tiposChave.map(tipo => (
                        <option key={tipo.value} value={tipo.value}>
                          {tipo.label}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="chave_pix" className="text-gray-700 font-medium">
                      Chave PIX
                    </Label>
                    <Input
                      id="chave_pix"
                      type="text"
                      value={pixConfig.chave_pix}
                      onChange={(e) => setPixConfig({
                        ...pixConfig,
                        chave_pix: e.target.value
                      })}
                      placeholder={getPlaceholder(pixConfig.tipo_chave)}
                      className="font-mono"
                    />
                  </div>
                </div>

                {/* Preview da chave formatada */}
                {pixConfig.chave_pix && (
                  <div className="bg-gray-50 rounded-lg p-4">
                    <Label className="text-sm text-gray-600">Preview da Chave:</Label>
                    <div className="font-mono text-lg text-gray-900 mt-1">
                      {formatChavePix(pixConfig.chave_pix, pixConfig.tipo_chave)}
                    </div>
                  </div>
                )}

                <Button
                  onClick={handleSavePixConfig}
                  disabled={loading || !pixConfig.chave_pix}
                  className="w-full md:w-auto bg-gradient-to-r from-green-500 to-green-600 hover:from-green-600 hover:to-green-700 text-white font-semibold py-3 px-8"
                >
                  {loading ? (
                    <div className="flex items-center">
                      <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white mr-2"></div>
                      Salvando...
                    </div>
                  ) : (
                    <>
                      <Save size={18} className="mr-2" />
                      Salvar Configuração
                    </>
                  )}
                </Button>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Informações */}
          <TabsContent value="info">
            <div className="grid gap-6">
              <Card className="shadow-lg">
                <CardHeader>
                  <CardTitle>Status do Sistema</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    <div className="flex items-center justify-between">
                      <span className="text-gray-600">PIX Configurado:</span>
                      <Badge variant={pixConfig.chave_pix ? "default" : "secondary"}>
                        {pixConfig.chave_pix ? "✅ Ativo" : "❌ Não configurado"}
                      </Badge>
                    </div>
                    
                    <div className="flex items-center justify-between">
                      <span className="text-gray-600">WhatsApp:</span>
                      <Badge variant="default">✅ Ativo</Badge>
                    </div>
                    
                    <div className="flex items-center justify-between">
                      <span className="text-gray-600">Website:</span>
                      <Badge variant="default">✅ Online</Badge>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card className="shadow-lg">
                <CardHeader>
                  <CardTitle>Informações de Contato</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3">
                    <div>
                      <Label className="text-gray-600">WhatsApp:</Label>
                      <p className="font-medium">https://wa.me/message/UUE3NEY4HHDRE1</p>
                    </div>
                    <div>
                      <Label className="text-gray-600">Instagram:</Label>
                      <p className="font-medium">@oscarindica</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
};