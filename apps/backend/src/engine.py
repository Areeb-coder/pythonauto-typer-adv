import sys
import pyautogui
import time
import json

def type_text(text, interval=0.01):
    """
    Types text using pyautogui with a small delay to ensure the target window is focused.
    """
    try:
        # Small delay to give user time to focus target window if testing locally
        time.sleep(0.5)
        
        pyautogui.write(text, interval=interval)
        return {"status": "success", "text": text}
    except Exception as e:
        return {"status": "error", "message": str(e)}

if __name__ == "__main__":
    if len(sys.argv) < 2:
        print(json.dumps({"status": "error", "message": "No text provided"}))
        sys.exit(1)

    text_to_type = sys.argv[1]
    typing_interval = 0.01
    
    if len(sys.argv) > 2:
        try:
            typing_interval = float(sys.argv[2])
        except ValueError:
            pass

    result = type_text(text_to_type, typing_interval)
    print(json.dumps(result))
