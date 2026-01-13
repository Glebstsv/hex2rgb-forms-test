import { useState, useEffect } from 'react';
import './App.css';

function App() {
  const [hexColor, setHexColor] = useState('#9921ff');
  const [rgbColor, setRgbColor] = useState('rgb(153, 33, 255)');
  const [isValid, setIsValid] = useState(true);
  const [backgroundColor, setBackgroundColor] = useState('#9921ff');

  // Функция для проверки HEX-цвета
  const isValidHex = (hex) => {
    const hexRegex = /^#([A-Fa-f0-9]{6})$/;
    return hexRegex.test(hex);
  };

  // Функция для конвертации HEX в RGB
  const hexToRgb = (hex) => {
    if (!isValidHex(hex)) {
      return null;
    }

    const r = parseInt(hex.slice(1, 3), 16);
    const g = parseInt(hex.slice(3, 5), 16);
    const b = parseInt(hex.slice(5, 7), 16);

    return `rgb(${r}, ${g}, ${b})`;
  };

  // Обработчик изменения значения в поле ввода
  const handleInputChange = (e) => {
    const value = e.target.value;
    setHexColor(value);

    // Проверяем, если введено 7 символов (включая #)
    if (value.length === 7) {
      if (isValidHex(value)) {
        const rgb = hexToRgb(value);
        setRgbColor(rgb);
        setIsValid(true);
        setBackgroundColor(value);
      } else {
        setRgbColor('Ошибка!');
        setIsValid(false);
        setBackgroundColor('#9921ff');
      }
    } else {
      // Сбрасываем состояние если меньше 7 символов
      setRgbColor('Введите 7 символов');
      setIsValid(true);
      setBackgroundColor('#9921ff');
    }
  };

  // Инициализация при загрузке компонента
  useEffect(() => {
    document.body.style.backgroundColor = backgroundColor;
    
    // Очистка при размонтировании
    return () => {
      document.body.style.backgroundColor = '';
    };
  }, [backgroundColor]);

  return (
    <div className="container">
      <label>
        <input
          type="text"
          className="input-field"
          value={hexColor}
          onChange={handleInputChange}
          placeholder="Введите код цвета..."
          maxLength={7}
        />
        <span className={`result ${!isValid ? 'error' : ''}`}>
          {rgbColor}
        </span>
      </label>
    </div>
  );
}

export default App;