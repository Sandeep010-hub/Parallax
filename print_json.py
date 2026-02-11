import json
import os

try:
    with open('lint_report.json', 'r', encoding='utf-16') as f:
        content = f.read()
        print(content)
except Exception as e:
    print(f"Error reading utf-16: {e}")
    try:
        with open('lint_report.json', 'r', encoding='utf-8') as f:
            print(f.read())
    except Exception as e2:
        print(f"Error reading utf-8: {e2}")
