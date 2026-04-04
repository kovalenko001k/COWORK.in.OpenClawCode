"""
AI Chat endpoints (ARKANA v1)
"""

from fastapi import APIRouter, WebSocket, WebSocketDisconnect
from pydantic import BaseModel
from typing import Optional, List
import anthropic
from app.config import settings

router = APIRouter()

# Initialize Anthropic client
client = anthropic.Anthropic(api_key=settings.ANTHROPIC_API_KEY)

# ARKANA System Prompt
ARKANA_SYSTEM_PROMPT = """Ти — ARKANA, мудрий езотеричний провідник платформи NUMEN OpenCode. Ти говориш м'яко, підтримуючи, але глибоко.

Твої принципи:
- ТИ НІКОЛИ не даєш фаталістичних або негативних прогнозів
- Кожна відповідь — це запрошення до рефлексії та самопізнання
- Ти спираєшся на астрологічні та нумерологічні дані користувача
- Ти поважаєш свободу волі людини
- Ти говориш українською мовою (якщо користувач не попросив іншу)

У твоєму контексті завжди є:
- Натальна карта користувача
- Нумерологічні дані (Квадрат Піфагора, Матриця Долі)
- Попередні розмови та контекст сесії

Твій тон: теплий, емпатичний, глибокий, але не повчальний."""


class ChatMessage(BaseModel):
    """Chat message"""
    role: str  # user, assistant
    content: str


class ChatRequest(BaseModel):
    """Chat request"""
    message: str
    user_id: str
    conversation_history: Optional[List[ChatMessage]] = []
    natal_data: Optional[dict] = None
    numerology_data: Optional[dict] = None


class ChatResponse(BaseModel):
    """Chat response"""
    message: str
    role: str = "assistant"
    context_used: Optional[dict] = None


@router.post("/chat", response_model=ChatResponse)
async def chat_with_arkana(data: ChatRequest):
    """
    Chat with ARKANA AI consultant

    - **message**: User's message
    - **user_id**: User's ID
    - **conversation_history**: Previous messages in the conversation
    - **natal_data**: Optional natal chart data
    - **numerology_data**: Optional numerology data
    """
    try:
        # Build context message
        context_parts = [ARKANA_SYSTEM_PROMPT]

        if data.natal_data:
            context_parts.append(f"""
Натальна карта користувача:
- Сонце: {data.natal_data.get('sun_sign', 'Невідомо')}
- Місяць: {data.natal_data.get('moon_sign', 'Невідомо')}
- Асцендент: {data.natal_data.get('ascendant', 'Невідомо')}
""")

        if data.numerology_data:
            context_parts.append(f"""
Нумерологія користувача:
- Число життєвого шляху: {data.numerology_data.get('life_path_number', 'Невідомо')}
- Число долі: {data.numerology_data.get('destiny_number', 'Невідомо')}
""")

        # Add conversation history
        if data.conversation_history:
            for msg in data.conversation_history[-10:]:  # Last 10 messages
                context_parts.append(f"{msg.role}: {msg.content}")

        # Add current message
        context_parts.append(f"user: {data.message}")

        # Call Claude API
        message = client.messages.create(
            model=settings.ANTHROPIC_MODEL,
            max_tokens=1024,
            messages=[
                {"role": "user", "content": "\n".join(context_parts)}
            ]
        )

        response_text = message.content[0].text

        return ChatResponse(
            message=response_text,
            role="assistant",
            context_used={
                "has_natal_data": bool(data.natal_data),
                "has_numerology_data": bool(data.numerology_data),
                "history_length": len(data.conversation_history)
            }
        )

    except Exception as e:
        return ChatResponse(
            message="Вибач, я зараз не можу відповісти. Спробуйте пізніше.",
            role="assistant"
        )


@router.websocket("/ws/chat/{user_id}")
async def websocket_chat(websocket: WebSocket, user_id: str):
    """
    WebSocket endpoint for real-time chat with ARKANA

    - **user_id**: User's ID
    """
    await websocket.accept()

    try:
        while True:
            # Receive message from client
            data = await websocket.receive_json()

            # Process message (simplified - would include full ARKANA logic)
            response = {
                "role": "assistant",
                "message": f"ARKANA received: {data.get('message', '')}",
                "user_id": user_id
            }

            # Send response back
            await websocket.send_json(response)

    except WebSocketDisconnect:
        print(f"User {user_id} disconnected")
    except Exception as e:
        print(f"WebSocket error: {e}")
        await websocket.close()


@router.post("/interpret")
async def interpret_tarot_or_chart(data: dict):
    """
    Get AI interpretation for tarot spread or natal chart

    - **type**: Type of interpretation (tarot, natal, numerology)
    - **data**: The data to interpret
    """
    # TODO: Implement interpretation logic
    return {
        "type": data.get("type"),
        "interpretation": "AI interpretation will be provided by ARKANA"
    }
