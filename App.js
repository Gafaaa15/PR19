import React, { useState, useEffect, useRef } from 'react';

const SimpleCounter = () => {
  const [count, setCount] = useState(0);
  return (
    <div style={styles.card}>
      <p>Счёт: {count}</p>
      <button onClick={() => setCount(count + 1)}>Увеличить</button>
    </div>
  );
};

const UnderscoreInput = () => {
  const [text, setText] = useState('');
  const handleChange = (e) => {
    const underscoredText = e.target.value.replace(/ /g, '_');
    setText(underscoredText);
  };
  return (
    <div style={styles.card}>
      <input type="text" onChange={handleChange} placeholder="Введите текст..." />
      <p>Результат: {text}</p>
    </div>
  );
};

const ToggleSlider = () => {
  const [isOn, setIsOn] = useState(false);
  return (
    <div style={styles.card}>
      <input 
        type="range" 
        min="0" 
        max="1" 
        step="1"
        value={isOn ? 1 : 0}
        onChange={(e) => setIsOn(e.target.value === '1')}
      />
      <p>Статус: <strong>{isOn ? 'Включено' : 'Выключено'}</strong></p>
    </div>
  );
};

const MountMessage = () => {
  useEffect(() => {
    console.log('Компонент загружен!');
  }, []);
  return <div style={styles.card}><p>Компонент загружен (смотрите консоль)</p></div>;
};

const CounterWithLog = () => {
  const [count, setCount] = useState(0);
  useEffect(() => {
    console.log(`Счётчик изменился: ${count}`);
  }, [count]);
  return (
    <div style={styles.card}>
      <p>Счёт: {count}</p>
      <button onClick={() => setCount(count + 1)}>Увеличить</button>
    </div>
  );
};

const LiveClock = () => {
  const [time, setTime] = useState(new Date());
  const [isRunning, setIsRunning] = useState(true);
  useEffect(() => {
    if (!isRunning) return;
    const interval = setInterval(() => {
      setTime(new Date());
    }, 1000);
    return () => clearInterval(interval);
  }, [isRunning]);
  return (
    <div style={styles.card}>
      <p style={styles.clock}>
        {time.getHours().toString().padStart(2, '0')}:
        {time.getMinutes().toString().padStart(2, '0')}:
        {time.getSeconds().toString().padStart(2, '0')}
      </p>
      <button onClick={() => setIsRunning(false)}>Стоп</button>
      <button onClick={() => setIsRunning(true)}>Старт</button>
    </div>
  );
};

const DelayedInput = () => {
  const [input, setInput] = useState('');
  const timeoutRef = useRef(null);
  useEffect(() => {
    if (timeoutRef.current) clearTimeout(timeoutRef.current);
    timeoutRef.current = setTimeout(() => {
      if (input.length > 0) {
        console.log(`Последний символ: ${input[input.length - 1]}`);
      }
    }, 1000);
    return () => {
      if (timeoutRef.current) clearTimeout(timeoutRef.current);
    };
  }, [input]);
  return (
    <div style={styles.card}>
      <input 
        type="text" 
        value={input}
        onChange={(e) => setInput(e.target.value)}
        placeholder="Введите текст..."
      />
      <p>Через 1 секунду символ появится в консоли</p>
    </div>
  );
};

const VowelFilter = () => {
  const [search, setSearch] = useState('');
  const [vowels, setVowels] = useState('');
  useEffect(() => {
    const vowelLetters = search.match(/[аеёиоуыэюяaeiou]/gi) || [];
    setVowels(vowelLetters.join(''));
  }, [search]);
  return (
    <div style={styles.card}>
      <input 
        type="text" 
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        placeholder="Введите текст..."
      />
      <p>Только гласные: {vowels}</p>
    </div>
  );
};

const CountdownTimer = () => {
  const [seconds, setSeconds] = useState('');
  const [timeLeft, setTimeLeft] = useState(0);
  const [isActive, setIsActive] = useState(false);
  useEffect(() => {
    let interval = null;
    if (isActive && timeLeft > 0) {
      interval = setInterval(() => {
        setTimeLeft(prev => prev - 1);
      }, 1000);
    } else if (timeLeft === 0 && isActive) {
      setIsActive(false);
    }
    return () => clearInterval(interval);
  }, [isActive, timeLeft]);
  const handleStart = () => {
    const secondsNum = parseInt(seconds);
    if (!isNaN(secondsNum) && secondsNum > 0) {
      setTimeLeft(secondsNum);
      setIsActive(true);
    }
  };
  const handleReset = () => {
    setIsActive(false);
    setTimeLeft(0);
    setSeconds('');
  };
  return (
    <div style={styles.card}>
      <input 
        type="number" 
        value={seconds}
        onChange={(e) => setSeconds(e.target.value)}
        placeholder="Введите секунды"
        disabled={isActive}
      />
      <button onClick={handleStart} disabled={isActive}>Старт</button>
      <button onClick={handleReset}>Сброс</button>
      <p>Осталось: {timeLeft} сек</p>
    </div>
  );
};

const ImageSlider = () => {
  const [images] = useState([
    'https://picsum.photos/id/1/300/200',
    'https://picsum.photos/id/2/300/200',
    'https://picsum.photos/id/3/300/200',
    'https://picsum.photos/id/4/300/200',
    'https://picsum.photos/id/5/300/200',
  ]);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(true);
  useEffect(() => {
    if (!isPlaying) return;
    const interval = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % images.length);
    }, 5000);
    return () => clearInterval(interval);
  }, [isPlaying, images.length]);
  const nextImage = () => setCurrentIndex((prev) => (prev + 1) % images.length);
  const prevImage = () => setCurrentIndex((prev) => (prev - 1 + images.length) % images.length);
  return (
    <div style={styles.card}>
      <div style={styles.sliderContainer}>
        <img src={images[currentIndex]} alt={`Слайд ${currentIndex + 1}`} style={styles.image} />
        <div style={styles.sliderControls}>
          <button onClick={prevImage}>◀ Назад</button>
          <button onClick={() => setIsPlaying(!isPlaying)}>{isPlaying ? '⏸ Пауза' : '▶ Старт'}</button>
          <button onClick={nextImage}>Вперёд ▶</button>
        </div>
        <p>Изображение {currentIndex + 1} из {images.length}</p>
      </div>
    </div>
  );
};

const App = () => {
  return (
    <div style={styles.app}>
      <h1 style={styles.title}>Практическая работа: useState + useEffect</h1>
      
      <h2 style={styles.sectionTitle}>Уровень 1: useState</h2>
      <SimpleCounter />
      <UnderscoreInput />
      <ToggleSlider />
      
      <h2 style={styles.sectionTitle}>Уровень 2: useEffect</h2>
      <MountMessage />
      <CounterWithLog />
      <LiveClock />
      <DelayedInput />
      
      <h2 style={styles.sectionTitle}>Уровень 3: useState + useEffect</h2>
      <VowelFilter />
      <CountdownTimer />
      <ImageSlider />
    </div>
  );
};

const styles = {
  app: {
    maxWidth: '1200px',
    margin: '0 auto',
    padding: '20px',
    fontFamily: 'Arial, sans-serif'
  },
  title: {
    textAlign: 'center',
    color: '#333',
    marginBottom: '30px'
  },
  sectionTitle: {
    color: '#555',
    marginTop: '30px',
    marginBottom: '20px',
    borderBottom: '2px solid #ddd',
    paddingBottom: '10px'
  },
  card: {
    border: '1px solid #ddd',
    borderRadius: '8px',
    padding: '20px',
    marginBottom: '20px',
    backgroundColor: '#f9f9f9',
    boxShadow: '0 2px 4px rgba(0,0,0,0.1)'
  },
  clock: {
    fontSize: '24px',
    fontWeight: 'bold',
    fontFamily: 'monospace'
  },
  sliderContainer: {
    textAlign: 'center'
  },
  image: {
    width: '300px',
    height: '200px',
    objectFit: 'cover',
    borderRadius: '8px',
    marginBottom: '15px'
  },
  sliderControls: {
    display: 'flex',
    gap: '10px',
    justifyContent: 'center',
    marginBottom: '10px'
  }
};

export default App;