# Contratos API - Oscar Indica Turismo Maceió

## Sistema de Pagamento PIX e Área Administrativa

### 1. ÁREA ADMINISTRATIVA

**Autenticação Admin:**
- POST /api/admin/login
  - Body: { username, password }
  - Response: { token, user }

- GET /api/admin/profile
  - Headers: Authorization: Bearer token
  - Response: { id, username, name }

**Gerenciamento PIX:**
- GET /api/admin/pix
  - Response: { chave_pix, tipo_chave }

- PUT /api/admin/pix
  - Body: { chave_pix, tipo_chave }
  - Response: { success, message }

**Gerenciamento de Preços:**
- GET /api/admin/combos
- PUT /api/admin/combos/:id
- GET /api/admin/tours
- PUT /api/admin/tours/:id

### 2. SISTEMA DE PAGAMENTO

**Reservas e Pagamentos:**
- POST /api/reservas
  - Body: { tipo, item_id, dados_cliente, valor }
  - Response: { reserva_id, qr_code_pix, chave_pix }

- GET /api/reservas/:id
  - Response: { reserva, status_pagamento }

**Geração PIX:**
- POST /api/pix/gerar
  - Body: { valor, descricao, cliente }
  - Response: { qr_code, chave_pix, codigo_copia_cola }

### 3. LEADS/CONTATOS

**Captura de Leads:**
- POST /api/leads
  - Body: { nome, telefone, email, interesse, mensagem }

- GET /api/admin/leads
  - Response: [{ id, nome, telefone, dados, created_at }]

### 4. MODELOS DE DADOS

**Admin:**
```javascript
{
  id: ObjectId,
  username: String,
  password: String (hashed),
  name: String,
  created_at: Date
}
```

**Configurações:**
```javascript
{
  id: ObjectId,
  chave_pix: String,
  tipo_chave: String, // cpf, cnpj, telefone, email, aleatoria
  combos: Array,
  tours: Array,
  updated_at: Date
}
```

**Reservas:**
```javascript
{
  id: ObjectId,
  tipo: String, // combo, tour
  item_id: String,
  cliente: {
    nome: String,
    telefone: String,
    email: String
  },
  valor: Number,
  status: String, // pendente, pago, cancelado
  pix_data: {
    qr_code: String,
    chave: String,
    codigo_copia_cola: String
  },
  created_at: Date
}
```

**Leads:**
```javascript
{
  id: ObjectId,
  nome: String,
  telefone: String,
  email: String,
  interesse: String,
  mensagem: String,
  status: String, // novo, contatado, convertido
  created_at: Date
}
```

### 5. INTEGRAÇÃO FRONTEND

**Remover Mocks:**
- Substituir mockData por chamadas API reais
- Implementar formulários de reserva com PIX
- Adicionar área administrativa (/admin)
- Sistema de notificações para novos leads

**Páginas Novas:**
- /admin/login - Login administrativo
- /admin/dashboard - Painel principal
- /admin/pix - Gerenciar chave PIX
- /admin/precos - Gerenciar preços
- /admin/leads - Ver contatos/reservas

### 6. FUNCIONALIDADES PIX

**Geração Automática:**
- QR Code para pagamento
- Código "Copia e Cola"
- Valor pré-preenchido
- Descrição da reserva

**Verificação Manual:**
- Admin pode marcar como "pago"
- Sistema de notificações
- Histórico de pagamentos