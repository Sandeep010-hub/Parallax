try:
    with open('lint_log.txt', 'r', encoding='utf-16') as f:
        lines = f.readlines()
        for line in lines:
            if "error" in line.lower() or "warning" in line.lower() or "c:\\" in line.lower() or "/" in line:
                print(line.strip())
except Exception as e:
    print(f"Error reading file utf-16: {e}")
    try:
        with open('lint_log.txt', 'r') as f:
             lines = f.readlines()
             for line in lines:
                if "error" in line.lower() or "warning" in line.lower() or "c:\\" in line.lower() or "/" in line:
                    print(line.strip())
    except Exception as e2:
        print(f"Error reading file default: {e2}")
