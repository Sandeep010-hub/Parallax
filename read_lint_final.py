try:
    with open('lint_final.txt', 'r', encoding='utf-8') as f:
        print(f.read())
except:
    try:
        with open('lint_final.txt', 'r') as f:
            print(f.read())
    except Exception as e:
        print(e)
