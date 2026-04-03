#!/usr/bin/env python3
"""
Скрипт для приветствия от OpenClaw.
"""

import sys


def main():
    """Основная функция скрипта."""
    print("Hello from OpenClaw!")
    print("Это тестовый скрипт для демонстрации работы с репозиторием.")
    print(f"Запущен из Python {sys.version_info.major}.{sys.version_info.minor}.{sys.version_info.micro}")
    
    # Дополнительное приветствие на русском
    print("\nПривет от OpenClaw! Рад работать с вами.")
    
    return 0


if __name__ == "__main__":
    sys.exit(main())