from fastapi import FastAPI, APIRouter, HTTPException, Depends
from dotenv import load_dotenv
from starlette.middleware.cors import CORSMiddleware
from motor.motor_asyncio import AsyncIOMotorClient
import os
from pathlib import Path
from datetime import datetime, timedelta
from typing import List, Optional
from pydantic import BaseModel
from passlib.context import CryptContext
from jose import JWTError, jwt
from fastapi.security import HTTPBearer
import uuid

ROOT_DIR = Path(__file__).parent
load_dotenv(ROOT_DIR / '.env')

# MongoDB connection
mongo_url = os.environ['MONGO_URL']
client = AsyncIOMotorClient(mongo_url)
db = client[os.environ['DB_NAME']]

# Auth setup
SECRET_KEY = "oscar-indica-turismo-secret-2025"
ALGORITHM = "HS256"
ACCESS_TOKEN_EXPIRE_MINUTES = 60 * 24 * 7

pwd_context = CryptContext(schemes=["bcrypt"], deprecated="auto")
security = HTTPBearer()

# Simple Models
class AdminLogin(BaseModel):
    username: str
    password: str

class PixConfig(BaseModel):
    chave_pix: str
    tipo_chave: str

class MessageResponse(BaseModel):
    success: bool
    message: str

class TokenResponse(BaseModel):
    token: str
    username: str

# Create app
app = FastAPI(title="Oscar Indica Turismo API")

app.add_middleware(
    CORSMiddleware,
    allow_credentials=True,
    allow_origins=["*"],
    allow_methods=["*"],
    allow_headers=["*"],
)

# Routes
api_router = APIRouter(prefix="/api")

@api_router.get("/")
async def root():
    return {"message": "Oscar Indica Turismo API - PIX Management System"}

# Simple PIX config routes
@api_router.post("/admin/login")
async def admin_login(login_data: AdminLogin):
    """Login simples para admin"""
    # Admin padrão: username=admin, password=oscar123
    if login_data.username == "admin" and login_data.password == "oscar123":
        access_token_expires = timedelta(minutes=ACCESS_TOKEN_EXPIRE_MINUTES)
        access_token = jwt.encode(
            {"sub": "admin", "exp": datetime.utcnow() + access_token_expires}, 
            SECRET_KEY, 
            algorithm=ALGORITHM
        )
        return TokenResponse(token=access_token, username="admin")
    
    raise HTTPException(status_code=401, detail="Credenciais inválidas")

@api_router.get("/admin/pix")
async def get_pix_config():
    """Buscar chave PIX"""
    config = await db.configuracoes.find_one({})
    if config and "chave_pix" in config:
        return {
            "chave_pix": config["chave_pix"],
            "tipo_chave": config.get("tipo_chave", "cpf")
        }
    return {"chave_pix": "", "tipo_chave": "cpf"}

@api_router.put("/admin/pix")
async def update_pix_config(pix_config: PixConfig):
    """Atualizar chave PIX"""
    try:
        await db.configuracoes.update_one(
            {},
            {"$set": {
                "chave_pix": pix_config.chave_pix,
                "tipo_chave": pix_config.tipo_chave,
                "updated_at": datetime.utcnow()
            }},
            upsert=True
        )
        return MessageResponse(success=True, message="Chave PIX atualizada com sucesso!")
    except Exception as e:
        raise HTTPException(status_code=400, detail=str(e))

@api_router.get("/configuracoes")
async def get_public_config():
    """Configurações públicas"""
    return {
        "company": {
            "name": "Oscar Indica Turismo Maceió",
            "whatsapp": "https://wa.me/message/UUE3NEY4HHDRE1",
            "instagram": "@oscarindica"
        }
    }

app.include_router(api_router)

@app.on_event("startup")
async def startup_event():
    print("🚀 Oscar Indica Turismo API iniciada!")
    print("📱 Admin: username=admin, password=oscar123")

@app.on_event("shutdown")
async def shutdown_event():
    client.close()