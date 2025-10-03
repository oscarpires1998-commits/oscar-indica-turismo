from motor.motor_asyncio import AsyncIOMotorClient
from pydantic import BaseModel, Field, EmailStr
from typing import List, Optional, Dict, Any
from datetime import datetime
import uuid
from enum import Enum

# Admin Models
class AdminLogin(BaseModel):
    username: str
    password: str

class AdminCreate(BaseModel):
    username: str
    password: str
    name: str

class Admin(BaseModel):
    id: str = Field(default_factory=lambda: str(uuid.uuid4()))
    username: str
    password: str  # Será hasheado
    name: str
    created_at: datetime = Field(default_factory=datetime.utcnow)

class AdminResponse(BaseModel):
    id: str
    username: str
    name: str

# PIX Models
class TipoChavePix(str, Enum):
    CPF = "cpf"
    CNPJ = "cnpj"
    TELEFONE = "telefone"
    EMAIL = "email"
    ALEATORIA = "aleatoria"

class PixConfig(BaseModel):
    chave_pix: str
    tipo_chave: TipoChavePix

class PixData(BaseModel):
    qr_code: Optional[str] = None
    chave: str
    codigo_copia_cola: Optional[str] = None
    valor: float
    descricao: str

# Cliente Models
class ClienteData(BaseModel):
    nome: str
    telefone: str
    email: Optional[EmailStr] = None

# Reserva Models
class StatusReserva(str, Enum):
    PENDENTE = "pendente"
    PAGO = "pago"
    CANCELADO = "cancelado"

class TipoReserva(str, Enum):
    COMBO = "combo"
    TOUR = "tour"

class ReservaCreate(BaseModel):
    tipo: TipoReserva
    item_id: str
    cliente: ClienteData
    valor: float
    observacoes: Optional[str] = None

class Reserva(BaseModel):
    id: str = Field(default_factory=lambda: str(uuid.uuid4()))
    tipo: TipoReserva
    item_id: str
    cliente: ClienteData
    valor: float
    status: StatusReserva = StatusReserva.PENDENTE
    pix_data: Optional[PixData] = None
    observacoes: Optional[str] = None
    created_at: datetime = Field(default_factory=datetime.utcnow)
    updated_at: Optional[datetime] = None

class ReservaResponse(BaseModel):
    id: str
    tipo: str
    item_id: str
    cliente: ClienteData
    valor: float
    status: str
    pix_data: Optional[PixData]
    observacoes: Optional[str]
    created_at: datetime

# Lead Models
class StatusLead(str, Enum):
    NOVO = "novo"
    CONTATADO = "contatado"
    CONVERTIDO = "convertido"

class LeadCreate(BaseModel):
    nome: str
    telefone: str
    email: Optional[EmailStr] = None
    interesse: str  # combo, tour, ou específico
    mensagem: Optional[str] = None

class Lead(BaseModel):
    id: str = Field(default_factory=lambda: str(uuid.uuid4()))
    nome: str
    telefone: str
    email: Optional[str] = None
    interesse: str
    mensagem: Optional[str] = None
    status: StatusLead = StatusLead.NOVO
    created_at: datetime = Field(default_factory=datetime.utcnow)

# Configurações Models
class ComboData(BaseModel):
    id: str
    title: str
    days: int
    description: str
    includes: List[str]
    price: float
    image: str

class TourData(BaseModel):
    id: str
    name: str
    description: str
    price: float
    duration: str
    notes: Optional[str] = None
    image: str
    category: str

class Configuracoes(BaseModel):
    id: str = Field(default_factory=lambda: str(uuid.uuid4()))
    chave_pix: Optional[str] = None
    tipo_chave: Optional[TipoChavePix] = None
    combos: List[ComboData] = []
    tours: Dict[str, List[TourData]] = {}
    updated_at: datetime = Field(default_factory=datetime.utcnow)

# PIX Generation Models
class PixGenerate(BaseModel):
    valor: float
    descricao: str
    cliente: Optional[str] = None

class PixResponse(BaseModel):
    qr_code: Optional[str] = None
    chave_pix: str
    codigo_copia_cola: str
    valor: float
    descricao: str

# Update Models
class UpdateReservaStatus(BaseModel):
    status: StatusReserva

class UpdateLeadStatus(BaseModel):
    status: StatusLead

# Response Models
class MessageResponse(BaseModel):
    success: bool
    message: str

class TokenResponse(BaseModel):
    token: str
    user: AdminResponse