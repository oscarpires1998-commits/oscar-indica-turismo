import qrcode
import io
import base64
from typing import Optional
import re

class PixGenerator:
    """Gerador de PIX com QR Code e código copia e cola"""
    
    @staticmethod
    def validate_chave_pix(chave: str, tipo: str) -> bool:
        """Valida chave PIX baseada no tipo"""
        if tipo == "cpf":
            # Remove formatação do CPF
            cpf = re.sub(r'[^0-9]', '', chave)
            return len(cpf) == 11 and cpf.isdigit()
        elif tipo == "cnpj":
            # Remove formatação do CNPJ
            cnpj = re.sub(r'[^0-9]', '', chave)
            return len(cnpj) == 14 and cnpj.isdigit()
        elif tipo == "telefone":
            # Valida telefone brasileiro
            telefone = re.sub(r'[^0-9]', '', chave)
            return len(telefone) >= 10 and len(telefone) <= 11
        elif tipo == "email":
            # Validação básica de email
            email_pattern = r'^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$'
            return re.match(email_pattern, chave) is not None
        elif tipo == "aleatoria":
            # Chave aleatória do PIX (UUID sem hífen)
            return len(chave) == 32 and chave.isalnum()
        return False
    
    @staticmethod
    def format_valor(valor: float) -> str:
        """Formata valor para PIX (sem vírgula, com ponto decimal)"""
        return f"{valor:.2f}".replace('.', '.')
    
    @staticmethod
    def generate_pix_payload(chave_pix: str, valor: float, descricao: str, nome_recebedor: str = "Oscar Indica Turismo") -> str:
        """Gera payload PIX EMV para QR Code"""
        
        # Formatar valores
        valor_formatado = PixGenerator.format_valor(valor)
        
        # Construir payload PIX EMV
        # Formato simplificado para PIX estático
        payload = ""
        
        # Payload Format Indicator
        payload += "000201"
        
        # Point of Initiation Method (PIX)
        payload += "010211"
        
        # Merchant Account Information (PIX)
        merchant_info = f"0014br.gov.bcb.pix01{len(chave_pix):02d}{chave_pix}"
        payload += f"26{len(merchant_info):02d}{merchant_info}"
        
        # Merchant Category Code
        payload += "52040000"
        
        # Transaction Currency (BRL)
        payload += "5303986"
        
        # Transaction Amount
        payload += f"54{len(valor_formatado):02d}{valor_formatado}"
        
        # Country Code
        payload += "5802BR"
        
        # Merchant Name
        nome_truncado = nome_recebedor[:25]  # Máximo 25 caracteres
        payload += f"59{len(nome_truncado):02d}{nome_truncado}"
        
        # Merchant City
        payload += "6007MACEIO"
        
        # Additional Data (Descrição)
        if descricao:
            desc_truncado = descricao[:50]  # Máximo 50 caracteres
            additional_data = f"05{len(desc_truncado):02d}{desc_truncado}"
            payload += f"62{len(additional_data):02d}{additional_data}"
        
        # CRC16 (será calculado)
        payload += "6304"
        
        # Calcular CRC16 (simplificado - em produção use biblioteca específica)
        crc = PixGenerator.calculate_crc16(payload)
        payload += crc
        
        return payload
    
    @staticmethod
    def calculate_crc16(payload: str) -> str:
        """Calcula CRC16 para PIX (implementação simplificada)"""
        # Esta é uma implementação básica
        # Em produção, use uma biblioteca específica para CRC16-CCITT
        crc = 0xFFFF
        for char in payload:
            crc ^= ord(char) << 8
            for _ in range(8):
                if crc & 0x8000:
                    crc = (crc << 1) ^ 0x1021
                else:
                    crc <<= 1
                crc &= 0xFFFF
        return f"{crc:04X}"
    
    @staticmethod
    def generate_qr_code(payload: str) -> str:
        """Gera QR Code em base64 a partir do payload PIX"""
        qr = qrcode.QRCode(
            version=1,
            error_correction=qrcode.constants.ERROR_CORRECT_L,
            box_size=10,
            border=4,
        )
        qr.add_data(payload)
        qr.make(fit=True)
        
        # Criar imagem
        img = qr.make_image(fill_color="black", back_color="white")
        
        # Converter para base64
        buffer = io.BytesIO()
        img.save(buffer, format='PNG')
        img_str = base64.b64encode(buffer.getvalue()).decode()
        
        return f"data:image/png;base64,{img_str}"
    
    @staticmethod
    def generate_pix_data(chave_pix: str, valor: float, descricao: str) -> dict:
        """Gera todos os dados PIX: payload, QR code e código copia e cola"""
        
        # Gerar payload PIX
        payload = PixGenerator.generate_pix_payload(chave_pix, valor, descricao)
        
        # Gerar QR Code
        qr_code = PixGenerator.generate_qr_code(payload)
        
        return {
            "qr_code": qr_code,
            "chave_pix": chave_pix,
            "codigo_copia_cola": payload,
            "valor": valor,
            "descricao": descricao
        }
    
    @staticmethod
    def format_chave_display(chave: str, tipo: str) -> str:
        """Formata chave PIX para exibição"""
        if tipo == "cpf":
            # Formatar CPF: 000.000.000-00
            cpf = re.sub(r'[^0-9]', '', chave)
            return f"{cpf[:3]}.{cpf[3:6]}.{cpf[6:9]}-{cpf[9:]}"
        elif tipo == "cnpj":
            # Formatar CNPJ: 00.000.000/0000-00
            cnpj = re.sub(r'[^0-9]', '', chave)
            return f"{cnpj[:2]}.{cnpj[2:5]}.{cnpj[5:8]}/{cnpj[8:12]}-{cnpj[12:]}"
        elif tipo == "telefone":
            # Formatar telefone: (00) 00000-0000
            telefone = re.sub(r'[^0-9]', '', chave)
            if len(telefone) == 11:
                return f"({telefone[:2]}) {telefone[2:7]}-{telefone[7:]}"
            else:
                return f"({telefone[:2]}) {telefone[2:6]}-{telefone[6:]}"
        else:
            return chave