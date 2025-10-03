from motor.motor_asyncio import AsyncIOMotorClient
from models import *
from auth import get_password_hash
import os

class Database:
    """Classe para gerenciar operações do banco de dados"""
    
    def __init__(self, db):
        self.db = db
    
    # Admin Operations
    async def create_admin(self, admin_data: AdminCreate) -> Admin:
        """Criar admin inicial"""
        # Verificar se já existe
        existing = await self.db.admins.find_one({"username": admin_data.username})
        if existing:
            raise ValueError("Admin já existe")
        
        # Criar admin
        admin = Admin(
            username=admin_data.username,
            password=get_password_hash(admin_data.password),
            name=admin_data.name
        )
        
        await self.db.admins.insert_one(admin.dict())
        return admin
    
    async def get_admin_by_username(self, username: str):
        """Buscar admin por username"""
        return await self.db.admins.find_one({"username": username})
    
    # Configurações Operations
    async def get_configuracoes(self) -> Optional[Configuracoes]:
        """Buscar configurações gerais"""
        config = await self.db.configuracoes.find_one({})
        if config:
            return Configuracoes(**config)
        return None
    
    async def update_pix_config(self, chave_pix: str, tipo_chave: TipoChavePix):
        """Atualizar configuração PIX"""
        config = await self.get_configuracoes()
        if not config:
            config = Configuracoes()
        
        config.chave_pix = chave_pix
        config.tipo_chave = tipo_chave
        config.updated_at = datetime.utcnow()
        
        await self.db.configuracoes.replace_one(
            {},
            config.dict(),
            upsert=True
        )
        return config
    
    async def update_combo_price(self, combo_id: str, new_price: float):
        """Atualizar preço de combo"""
        config = await self.get_configuracoes()
        if config and config.combos:
            for combo in config.combos:
                if combo.id == combo_id:
                    combo.price = new_price
                    break
            
            config.updated_at = datetime.utcnow()
            await self.db.configuracoes.replace_one({}, config.dict())
    
    # Reserva Operations
    async def create_reserva(self, reserva_data: ReservaCreate) -> Reserva:
        """Criar nova reserva"""
        reserva = Reserva(**reserva_data.dict())
        await self.db.reservas.insert_one(reserva.dict())
        return reserva
    
    async def get_reserva(self, reserva_id: str) -> Optional[Reserva]:
        """Buscar reserva por ID"""
        reserva = await self.db.reservas.find_one({"id": reserva_id})
        if reserva:
            return Reserva(**reserva)
        return None
    
    async def update_reserva_pix(self, reserva_id: str, pix_data: PixData):
        """Atualizar dados PIX da reserva"""
        await self.db.reservas.update_one(
            {"id": reserva_id},
            {"$set": {
                "pix_data": pix_data.dict(),
                "updated_at": datetime.utcnow()
            }}
        )
    
    async def update_reserva_status(self, reserva_id: str, status: StatusReserva):
        """Atualizar status da reserva"""
        await self.db.reservas.update_one(
            {"id": reserva_id},
            {"$set": {
                "status": status.value,
                "updated_at": datetime.utcnow()
            }}
        )
    
    async def get_all_reservas(self) -> List[Reserva]:
        """Listar todas as reservas"""
        cursor = self.db.reservas.find({}).sort("created_at", -1)
        reservas = []
        async for reserva in cursor:
            reservas.append(Reserva(**reserva))
        return reservas
    
    # Lead Operations
    async def create_lead(self, lead_data: LeadCreate) -> Lead:
        """Criar novo lead"""
        lead = Lead(**lead_data.dict())
        await self.db.leads.insert_one(lead.dict())
        return lead
    
    async def get_all_leads(self) -> List[Lead]:
        """Listar todos os leads"""
        cursor = self.db.leads.find({}).sort("created_at", -1)
        leads = []
        async for lead in cursor:
            leads.append(Lead(**lead))
        return leads
    
    async def update_lead_status(self, lead_id: str, status: StatusLead):
        """Atualizar status do lead"""
        await self.db.leads.update_one(
            {"id": lead_id},
            {"$set": {"status": status.value}}
        )
    
    # Inicialização
    async def initialize_default_data(self):
        """Inicializar dados padrão"""
        # Criar admin padrão se não existir
        admin_exists = await self.db.admins.find_one({"username": "admin"})
        if not admin_exists:
            default_admin = AdminCreate(
                username="admin",
                password="oscar123",  # MUDAR EM PRODUÇÃO
                name="Oscar Indica"
            )
            await self.create_admin(default_admin)
            print("✅ Admin padrão criado: username=admin, password=oscar123")
        
        # Criar configurações padrão se não existirem
        config_exists = await self.db.configuracoes.find_one({})
        if not config_exists:
            # Dados dos combos (do mock.js)
            combos_default = [
                {
                    "id": "1",
                    "title": "Combo 2 Dias",
                    "days": 2,
                    "description": "Perfeito para conhecer o essencial de Maceió",
                    "includes": ["Transporte incluído", "Guia credenciado", "City Tour", "Praias do Sul"],
                    "price": 280.0,
                    "image": "https://images.unsplash.com/photo-1702743599501-a821d0b38b66"
                },
                {
                    "id": "2", 
                    "title": "Combo 3 Dias",
                    "days": 3,
                    "description": "Explore Maceió e arredores com tranquilidade",
                    "includes": ["Transporte incluído", "Guia credenciado", "Praias do Sul e Norte", "Passeio de Buggy", "São Miguel dos Milagres"],
                    "price": 420.0,
                    "image": "https://images.unsplash.com/photo-1518509562904-e7ef99cdcc86"
                },
                {
                    "id": "3",
                    "title": "Combo 4 Dias", 
                    "days": 4,
                    "description": "A experiência completa de Alagoas",
                    "includes": ["Transporte incluído", "Guia credenciado", "Todas as praias", "Passeio de Buggy", "São Miguel dos Milagres", "Maragogi"],
                    "price": 560.0,
                    "image": "https://images.unsplash.com/photo-1544945582-052b29cd29e4"
                }
            ]
            
            # Tours default (do mock.js)
            tours_default = {
                "praias": [
                    {
                        "id": "1",
                        "name": "Praias do Sul",
                        "description": "Praia do Francês, Barra de São Miguel, Praia do Gunga",
                        "price": 80.0,
                        "duration": "8 horas",
                        "notes": "Ideal para relaxar e curtir o mar",
                        "image": "https://images.unsplash.com/photo-1616181839580-afeceae27575",
                        "category": "praias"
                    },
                    {
                        "id": "2",
                        "name": "Praias do Norte",
                        "description": "Paripueira, Barra de Santo Antônio, Piscinas Naturais", 
                        "price": 70.0,
                        "duration": "8 horas",
                        "notes": "Águas cristalinas e piscinas naturais",
                        "image": "https://images.pexels.com/photos/10154915/pexels-photo-10154915.jpeg",
                        "category": "praias"
                    }
                ],
                "mar": [
                    {
                        "id": "3",
                        "name": "Passeio de Catamaran",
                        "description": "Navegação pela costa de Maceió com paradas para banho",
                        "price": 60.0,
                        "duration": "4 horas",
                        "notes": "Sujeito às condições climáticas",
                        "image": "https://images.unsplash.com/photo-1611681441792-2897411006e4",
                        "category": "mar"
                    }
                ],
                "aventura": [
                    {
                        "id": "4", 
                        "name": "Passeio de Buggy",
                        "description": "Aventura pelas dunas e praias com buggy 4x4",
                        "price": 100.0,
                        "duration": "6 horas",
                        "notes": "Emoção garantida!",
                        "image": "https://images.unsplash.com/photo-1551560506-6274399b7f81",
                        "category": "aventura"
                    }
                ],
                "noturno": [
                    {
                        "id": "5",
                        "name": "City Tour Noturno",
                        "description": "Conheça os pontos turísticos de Maceió à noite",
                        "price": 50.0,
                        "duration": "3 horas", 
                        "notes": "Experiência única da cidade",
                        "image": "https://images.pexels.com/photos/3002804/pexels-photo-3002804.jpeg",
                        "category": "noturno"
                    }
                ]
            }
            
            config_default = Configuracoes(
                combos=[ComboData(**combo) for combo in combos_default],
                tours={category: [TourData(**tour) for tour in tours] for category, tours in tours_default.items()}
            )
            
            await self.db.configuracoes.insert_one(config_default.dict())
            print("✅ Configurações padrão criadas")