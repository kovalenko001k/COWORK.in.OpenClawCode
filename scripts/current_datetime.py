#!/usr/bin/env python3
"""
Скрипт для вывода текущей даты и времени.
"""

import datetime
import sys


def get_current_datetime():
    """Возвращает текущую дату и время в формате строки."""
    now = datetime.datetime.now()
    return now.strftime("%Y-%m-%d %H:%M:%S")


def main():
    """Основная функция скрипта."""
    current_datetime = get_current_datetime()
    print(f"Текущая дата и время: {current_datetime}")
    
    # Дополнительная информация
    print(f"День недели: {datetime.datetime.now().strftime('%A')}")
    print(f"Часовой пояс: UTC{datetime.datetime.now().astimezone().strftime('%z')}")
    
    return 0


if __name__ == "__main__":
    sys.exit(main())