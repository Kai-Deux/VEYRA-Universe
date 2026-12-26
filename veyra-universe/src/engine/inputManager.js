const pressedKeys = new Set();

let isListening = false;

function handleKeyDown(event) {
  pressedKeys.add(event.code);
}

function handleKeyUp(event) {
  pressedKeys.delete(event.code);
}

function handleBlur() {
  pressedKeys.clear();
}

export function startInputManager() {
  if (isListening) {
    return;
  }

  window.addEventListener("keydown", handleKeyDown);
  window.addEventListener("keyup", handleKeyUp);
  window.addEventListener("blur", handleBlur);

  isListening = true;
}

export function stopInputManager() {
  window.removeEventListener("keydown", handleKeyDown);
  window.removeEventListener("keyup", handleKeyUp);
  window.removeEventListener("blur", handleBlur);

  pressedKeys.clear();

  isListening = false;
}

export function isKeyPressed(keyCode) {
  return pressedKeys.has(keyCode);
}

export function getPressedKeys() {
  return [...pressedKeys];
}
