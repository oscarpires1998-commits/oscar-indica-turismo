import React, { useState, useEffect } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '../ui/card';
import { Button } from '../ui/button';
import { Input } from '../ui/input';
import { Label } from '../ui/label';
import { Textarea } from '../ui/textarea';
import { Badge } from '../ui/badge';
import { Alert } from '../ui/alert';
import { 
  Save, 
  Edit, 
  Plus, 
  Trash2, 
  CheckCircle, 
  AlertCircle,
  DollarSign 
} from 'lucide-react';
import { mockData } from '../../data/mock';

export const ComboEditor = () => {
  const [combos, setCombos] = useState(mockData.combos);
  const [editingCombo, setEditingCombo] = useState(null);
  const [message, setMessage] = useState({ type: '', text: '' });
  const [loading, setLoading] = useState(false);

  const handleEditCombo = (combo) => {
    setEditingCombo({
      ...combo,
      includes: combo.includes.join('\n') // Convert array to text
    });
  };

  const handleSaveCombo = async () => {
    setLoading(true);
    setMessage({ type: '', text: '' });

    try {
      // Convert includes back to array
      const updatedCombo = {
        ...editingCombo,
        includes: editingCombo.includes.split('\n').filter(item => item.trim() !== '')
      };

      // Update local state
      const updatedCombos = combos.map(combo => 
        combo.id === updatedCombo.id ? updatedCombo : combo
      );
      setCombos(updatedCombos);

      // Update mock data (in a real app, this would be an API call)
      mockData.combos = updatedCombos;

      setMessage({ 
        type: 'success', 
        text: 'Combo atualizado com sucesso!' 
      });
      setEditingCombo(null);

    } catch (error) {
      setMessage({ 
        type: 'error', 
        text: 'Erro ao salvar combo: ' + error.message 
      });
    } finally {
      setLoading(false);
    }
  };

  const handleCancelEdit = () => {
    setEditingCombo(null);
    setMessage({ type: '', text: '' });
  };

  const formatPrice = (price) => {
    return new Intl.NumberFormat('pt-BR', {
      style: 'currency',
      currency: 'BRL'
    }).format(price);
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold text-gray-900">Gerenciar Combos</h2>
          <p className="text-gray-600">Edite preços, descrições e informações dos combos</p>
        </div>
      </div>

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

      {/* Combos Grid */}
      <div className="grid gap-6">
        {combos.map((combo) => (
          <Card key={combo.id} className="shadow-lg">
            <CardHeader className="pb-4">
              <div className="flex items-center justify-between">
                <div>
                  <CardTitle className="text-xl text-gray-900">
                    {combo.title}
                  </CardTitle>
                  <div className="flex items-center space-x-2 mt-2">
                    <Badge variant="secondary">{combo.days} dias</Badge>
                    <Badge className="bg-green-100 text-green-700">
                      <DollarSign size={14} className="mr-1" />
                      {formatPrice(combo.price)}
                    </Badge>
                  </div>
                </div>
                <Button
                  onClick={() => handleEditCombo(combo)}
                  variant="outline"
                  size="sm"
                  disabled={editingCombo?.id === combo.id}
                >
                  <Edit size={16} className="mr-2" />
                  Editar
                </Button>
              </div>
            </CardHeader>

            <CardContent>
              {editingCombo?.id === combo.id ? (
                <div className="space-y-4">
                  <div className="grid md:grid-cols-2 gap-4">
                    <div>
                      <Label htmlFor="title">Título</Label>
                      <Input
                        id="title"
                        value={editingCombo.title}
                        onChange={(e) => setEditingCombo({
                          ...editingCombo,
                          title: e.target.value
                        })}
                      />
                    </div>
                    <div>
                      <Label htmlFor="price">Preço (R$)</Label>
                      <Input
                        id="price"
                        type="number"
                        step="0.01"
                        value={editingCombo.price}
                        onChange={(e) => setEditingCombo({
                          ...editingCombo,
                          price: parseFloat(e.target.value) || 0
                        })}
                      />
                    </div>
                  </div>

                  <div>
                    <Label htmlFor="description">Descrição</Label>
                    <Input
                      id="description"
                      value={editingCombo.description}
                      onChange={(e) => setEditingCombo({
                        ...editingCombo,
                        description: e.target.value
                      })}
                    />
                  </div>

                  <div>
                    <Label htmlFor="includes">O que está incluído (um item por linha)</Label>
                    <Textarea
                      id="includes"
                      value={editingCombo.includes}
                      onChange={(e) => setEditingCombo({
                        ...editingCombo,
                        includes: e.target.value
                      })}
                      rows={6}
                      placeholder="Digite um item por linha..."
                    />
                  </div>

                  <div className="flex space-x-3">
                    <Button
                      onClick={handleSaveCombo}
                      disabled={loading}
                      className="bg-green-500 hover:bg-green-600 text-white"
                    >
                      {loading ? (
                        <div className="flex items-center">
                          <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white mr-2"></div>
                          Salvando...
                        </div>
                      ) : (
                        <>
                          <Save size={16} className="mr-2" />
                          Salvar
                        </>
                      )}
                    </Button>
                    <Button
                      onClick={handleCancelEdit}
                      variant="outline"
                    >
                      Cancelar
                    </Button>
                  </div>
                </div>
              ) : (
                <div className="space-y-3">
                  <p className="text-gray-600">{combo.description}</p>
                  
                  <div>
                    <h4 className="font-semibold text-gray-900 mb-2">Incluído:</h4>
                    <ul className="space-y-1">
                      {combo.includes.map((item, index) => (
                        <li key={index} className="flex items-start">
                          <span className="text-green-500 mr-2">•</span>
                          <span className="text-sm text-gray-600">{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              )}
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Tips */}
      <Card className="bg-blue-50 border-blue-200">
        <CardContent className="p-6">
          <h3 className="font-semibold text-blue-900 mb-3">💡 Dicas de Edição</h3>
          <ul className="text-sm text-blue-800 space-y-1">
            <li>• As alterações são aplicadas imediatamente no site</li>
            <li>• Use preços em reais (ex: 155 para R$ 155,00)</li>
            <li>• No campo "Incluído", escreva um item por linha</li>
            <li>• Mantenha as descrições claras e atrativas</li>
          </ul>
        </CardContent>
      </Card>
    </div>
  );
};