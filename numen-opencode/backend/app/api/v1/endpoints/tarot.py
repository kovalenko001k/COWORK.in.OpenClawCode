"""
Tarot endpoints
"""

from fastapi import APIRouter
from pydantic import BaseModel
from typing import List, Optional
import random

router = APIRouter()


class TarotCard(BaseModel):
    """Tarot card"""
    id: int
    name: str
    name_uk: str
    name_ru: str
    name_en: str
    arcana: str  # Major or Minor
    number: Optional[int] = None
    suit: Optional[str] = None  # Wands, Cups, Swords, Pentacles
    meaning_upright: str
    meaning_reversed: str
    archetype: str


class TarotDrawRequest(BaseModel):
    """Request for tarot draw"""
    spread_type: str  # single, three-card, celtic-cross
    question: Optional[str] = None


class TarotDrawResponse(BaseModel):
    """Tarot draw response"""
    spread_type: str
    cards: List[dict]
    question: Optional[str]
    interpretation: Optional[str]


# Sample tarot cards database (78 cards would be in PostgreSQL)
SAMPLE_TAROT_CARDS = [
    {
        "id": 0,
        "name": "The Fool",
        "name_uk": "Блазень",
        "name_ru": "Шут",
        "name_en": "The Fool",
        "arcana": "Major",
        "number": 0,
        "meaning_upright": "New beginnings, innocence, spontaneity",
        "meaning_reversed": "Recklessness, risk-taking, inconsideration",
        "archetype": "The Innocent"
    },
    {
        "id": 1,
        "name": "The Magician",
        "name_uk": "Маг",
        "name_ru": "Маг",
        "name_en": "The Magician",
        "arcana": "Major",
        "number": 1,
        "meaning_upright": "Manifestation, resourcefulness, power",
        "meaning_reversed": "Manipulation, poor planning, latent talents",
        "archetype": "The Creator"
    },
    {
        "id": 2,
        "name": "The High Priestess",
        "name_uk": "Верховна Жриця",
        "name_ru": "Жрица",
        "name_en": "The High Priestess",
        "arcana": "Major",
        "number": 2,
        "meaning_upright": "Intuition, sacred knowledge, divine feminine",
        "meaning_reversed": "Secrets, disconnected from intuition, withdrawal",
        "archetype": "The Mystic"
    },
]


@router.get("/cards")
async def get_all_cards(language: str = "uk"):
    """
    Get all tarot cards

    - **language**: Language for card names (uk, ru, en)
    """
    # TODO: Fetch from PostgreSQL database
    return {"cards": SAMPLE_TAROT_CARDS}


@router.get("/cards/{card_id}")
async def get_card(card_id: int, language: str = "uk"):
    """
    Get a specific tarot card

    - **card_id**: Card ID (0-77)
    - **language**: Language for card names (uk, ru, en)
    """
    # TODO: Fetch from PostgreSQL database
    card = next((c for c in SAMPLE_TAROT_CARDS if c["id"] == card_id), None)
    if not card:
        return {"error": "Card not found"}
    return card


@router.post("/draw", response_model=TarotDrawResponse)
async def draw_tarot(data: TarotDrawRequest):
    """
    Draw tarot cards for a spread

    - **spread_type**: Type of spread (single, three-card, celtic-cross)
    - **question**: Optional question for the reading
    """
    # TODO: Implement cryptographically secure random selection
    # TODO: Store reading in database
    # TODO: AI interpretation via ARKANA

    spread_sizes = {
        "single": 1,
        "three-card": 3,
        "celtic-cross": 10,
    }

    num_cards = spread_sizes.get(data.spread_type, 1)
    selected_cards = random.sample(SAMPLE_TAROT_CARDS, min(num_cards, len(SAMPLE_TAROT_CARDS)))

    positions = {
        "single": ["Card"],
        "three-card": ["Past", "Present", "Future"],
        "celtic-cross": [
            "Present", "Challenge", "Past", "Future", "Above",
            "Below", "Advice", "External", "Hopes/Fears", "Outcome"
        ]
    }

    cards_with_position = [
        {
            "position": positions[data.spread_type][i] if i < len(positions[data.spread_type]) else f"Position {i+1}",
            "card": card,
            "reversed": random.choice([True, False])
        }
        for i, card in enumerate(selected_cards)
    ]

    return TarotDrawResponse(
        spread_type=data.spread_type,
        cards=cards_with_position,
        question=data.question,
        interpretation="AI interpretation will be provided by ARKANA"
    )


@router.get("/spreads")
async def get_spreads():
    """
    Get available tarot spread types
    """
    return {
        "spreads": [
            {
                "id": "single",
                "name": "Single Card",
                "name_uk": "Одна карта",
                "name_ru": "Одна карта",
                "cards": 1,
                "description": "Quick answer to a specific question"
            },
            {
                "id": "three-card",
                "name": "Three Card Spread",
                "name_uk": "Три карти",
                "name_ru": "Три карты",
                "cards": 3,
                "description": "Past, Present, Future reading"
            },
            {
                "id": "celtic-cross",
                "name": "Celtic Cross",
                "name_uk": "Кельтський хрест",
                "name_ru": "Кельтский крест",
                "cards": 10,
                "description": "Comprehensive 10-card reading"
            }
        ]
    }
