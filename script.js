document.addEventListener('DOMContentLoaded', function() {
    const boxLid = document.getElementById('boxLid');
    const cat = document.getElementById('cat');
    const actionBtn = document.getElementById('actionBtn');
    const box = document.getElementById('box');
    
    let isBoxOpen = false;
    let isCatVisible = false;
    
    // Инициализация - котик скрыт
    cat.classList.add('hidden');
    
    // Обработчик клика по кнопке
    actionBtn.addEventListener('click', function() {
        if (!isBoxOpen) {
            openBox();
        } else {
            closeBox();
        }
    });
    
    // Обработчик клика по котику - ускоряет процесс
    cat.addEventListener('click', function() {
        if (isCatVisible) {
            // Котик сразу нажимает на кнопку
            catAutoClick();
        }
    });
    
    // Добавляем обработчик для touch устройств
    cat.addEventListener('touchstart', function(e) {
        e.preventDefault();
        if (isCatVisible) {
            // Котик сразу нажимает на кнопку
            catAutoClick();
        }
    });
    
    // Функция открытия коробки
    function openBox() {
        isBoxOpen = true;
        boxLid.classList.add('open');
        actionBtn.textContent = 'Закрыть коробку! 📦';
        actionBtn.style.background = 'linear-gradient(45deg, #4CAF50, #45a049)';
        
        // Показываем котика через небольшую задержку
        setTimeout(() => {
            showCat();
        }, 300);
    }
    
    // Функция закрытия коробки
    function closeBox() {
        isBoxOpen = false;
        boxLid.classList.remove('open');
        actionBtn.textContent = 'Открыть коробку! 🎁';
        actionBtn.style.background = 'linear-gradient(45deg, #FF6B6B, #FF8E53)';
        
        // Скрываем котика
        hideCat();
    }
    
    // Функция показа котика
    function showCat() {
        isCatVisible = true;
        cat.classList.remove('hidden');
        cat.classList.add('visible');
        
        // Добавляем звуковой эффект (если браузер поддерживается)
        playMeowSound();
        
        // Добавляем эффект частиц
        createSparkles();
        
        // Котик автоматически нажимает на кнопку через 3 секунды
        setTimeout(() => {
            if (isCatVisible) {
                catAutoClick();
            }
        }, 3000);
    }
    
    // Функция скрытия котика
    function hideCat() {
        isCatVisible = false;
        cat.classList.remove('visible');
        cat.classList.add('hidden');
        
        // Добавляем эффект частиц при скрытии
        createHideSparkles();
        
        // Добавляем звук при скрытии
        playHideSound();
    }
    
    // Функция создания искр при появлении котика
    function createSparkles() {
        for (let i = 0; i < 15; i++) {
            setTimeout(() => {
                const sparkle = document.createElement('div');
                sparkle.className = 'sparkle';
                sparkle.style.cssText = `
                    position: absolute;
                    width: 4px;
                    height: 4px;
                    background: #FFD700;
                    border-radius: 50%;
                    pointer-events: none;
                    z-index: 100;
                    left: ${Math.random() * 300 + 50}px;
                    top: ${Math.random() * 200 + 100}px;
                    animation: sparkle 1s ease-out forwards;
                `;
                
                document.body.appendChild(sparkle);
                
                // Удаляем искру после анимации
                setTimeout(() => {
                    if (sparkle.parentNode) {
                        sparkle.parentNode.removeChild(sparkle);
                    }
                }, 1000);
            }, i * 50);
        }
    }
    
    // Функция создания искр при скрытии котика
    function createHideSparkles() {
        for (let i = 0; i < 10; i++) {
            setTimeout(() => {
                const sparkle = document.createElement('div');
                sparkle.className = 'sparkle';
                sparkle.style.cssText = `
                    position: absolute;
                    width: 3px;
                    height: 3px;
                    background: #87CEEB;
                    border-radius: 50%;
                    pointer-events: none;
                    z-index: 100;
                    left: ${Math.random() * 300 + 50}px;
                    top: ${Math.random() * 200 + 100}px;
                    animation: hideSparkle 0.8s ease-out forwards;
                `;
                
                document.body.appendChild(sparkle);
                
                // Удаляем искру после анимации
                setTimeout(() => {
                    if (sparkle.parentNode) {
                        sparkle.parentNode.removeChild(sparkle);
                    }
                }, 800);
            }, i * 40);
        }
    }
    
    // Функция воспроизведения звука мяуканья
    function playMeowSound() {
        try {
            // Создаем простой звук мяуканья с помощью Web Audio API
            const audioContext = new (window.AudioContext || window.webkitAudioContext)();
            const oscillator = audioContext.createOscillator();
            const gainNode = audioContext.createGain();
            
            oscillator.connect(gainNode);
            gainNode.connect(audioContext.destination);
            
            oscillator.frequency.setValueAtTime(800, audioContext.currentTime);
            oscillator.frequency.setValueAtTime(600, audioContext.currentTime + 0.1);
            oscillator.frequency.setValueAtTime(400, audioContext.currentTime + 0.2);
            
            gainNode.gain.setValueAtTime(0.1, audioContext.currentTime);
            gainNode.gain.exponentialRampToValueAtTime(0.01, audioContext.currentTime + 0.3);
            
            oscillator.start(audioContext.currentTime);
            oscillator.stop(audioContext.currentTime + 0.3);
        } catch (e) {
            // Если Web Audio API не поддерживается, игнорируем
            console.log('Web Audio API не поддерживается');
        }
    }
    
    // Функция воспроизведения звука при скрытии
    function playHideSound() {
        try {
            const audioContext = new (window.AudioContext || window.webkitAudioContext)();
            const oscillator = audioContext.createOscillator();
            const gainNode = audioContext.createGain();
            
            oscillator.connect(gainNode);
            gainNode.connect(audioContext.destination);
            
            oscillator.frequency.setValueAtTime(300, audioContext.currentTime);
            oscillator.frequency.setValueAtTime(200, audioContext.currentTime + 0.1);
            
            gainNode.gain.setValueAtTime(0.05, audioContext.currentTime);
            gainNode.gain.exponentialRampToValueAtTime(0.01, audioContext.currentTime + 0.2);
            
            oscillator.start(audioContext.currentTime);
            oscillator.stop(audioContext.currentTime + 0.2);
        } catch (e) {
            console.log('Web Audio API не поддерживается');
        }
    }
    
    // Функция показа подсказок
    function showHint(message) {
        const hint = document.createElement('div');
        hint.style.cssText = `
            position: fixed;
            top: 50%;
            left: 50%;
            transform: translate(-50%, -50%);
            background: rgba(0,0,0,0.8);
            color: white;
            padding: 20px;
            border-radius: 15px;
            box-shadow: 0 10px 30px rgba(0,0,0,0.5);
            z-index: 1000;
            text-align: center;
            font-size: 1.1rem;
            max-width: 300px;
            animation: hintPop 0.5s ease-out;
        `;
        hint.innerHTML = message;
        document.body.appendChild(hint);
        
        setTimeout(() => {
            hint.style.animation = 'hintFade 0.5s ease-in forwards';
            setTimeout(() => {
                if (hint.parentNode) {
                    hint.parentNode.removeChild(hint);
                }
            }, 500);
        }, 2000);
    }
    
    // Добавляем CSS анимации для искр и подсказок
    const style = document.createElement('style');
    style.textContent = `
        @keyframes sparkle {
            0% {
                transform: scale(0) rotate(0deg);
                opacity: 1;
            }
            50% {
                transform: scale(1) rotate(180deg);
                opacity: 1;
            }
            100% {
                transform: scale(0) rotate(360deg);
                opacity: 0;
            }
        }
        
        @keyframes hideSparkle {
            0% {
                transform: scale(1) rotate(0deg);
                opacity: 1;
            }
            100% {
                transform: scale(0) rotate(180deg);
                opacity: 0;
            }
        }
        
        @keyframes hintPop {
            0% {
                transform: translate(-50%, -50%) scale(0.5);
                opacity: 0;
            }
            100% {
                transform: translate(-50%, -50%) scale(1);
                opacity: 1;
            }
        }
        
        @keyframes hintFade {
            0% {
                transform: translate(-50%, -50%) scale(1);
                opacity: 1;
            }
            100% {
                transform: translate(-50%, -50%) scale(0.8);
                opacity: 0;
            }
        }
    `;
    document.head.appendChild(style);
    
    // Добавляем интерактивность для коробки
    box.addEventListener('mouseenter', function() {
        if (!isBoxOpen) {
            box.style.transform = 'scale(1.05)';
            box.style.transition = 'transform 0.3s ease';
        }
    });
    
    box.addEventListener('mouseleave', function() {
        if (!isBoxOpen) {
            box.style.transform = 'scale(1)';
        }
    });
    
    // Добавляем анимацию для котика при наведении
    cat.addEventListener('mouseenter', function() {
        if (isCatVisible) {
            cat.style.transform = 'translateX(-50%) translateY(-20px) scale(1.1)';
        }
    });
    
    cat.addEventListener('mouseleave', function() {
        if (isCatVisible) {
            cat.style.transform = 'translateX(-50%) translateY(-20px) scale(1)';
        }
    });
    
    // Добавляем подсказки при первом посещении
    if (!localStorage.getItem('catBoxVisited')) {
        setTimeout(() => {
            const hint = document.createElement('div');
            hint.style.cssText = `
                position: fixed;
                top: 20px;
                right: 20px;
                background: rgba(255,255,255,0.9);
                color: #333;
                padding: 15px;
                border-radius: 10px;
                box-shadow: 0 5px 15px rgba(0,0,0,0.2);
                z-index: 1000;
                animation: slideIn 0.5s ease-out;
            `;
            hint.innerHTML = '💡 <strong>Подсказка:</strong><br>Нажми на кнопку, чтобы открыть коробку!';
            document.body.appendChild(hint);
            
            setTimeout(() => {
                hint.style.animation = 'slideOut 0.5s ease-in forwards';
                setTimeout(() => {
                    if (hint.parentNode) {
                        hint.parentNode.removeChild(hint);
                    }
                }, 500);
            }, 4000);
            
            localStorage.setItem('catBoxVisited', 'true');
        }, 2000);
    }
    
    // Добавляем CSS анимации для подсказок
    const hintStyle = document.createElement('style');
    hintStyle.textContent = `
        @keyframes slideIn {
            from { transform: translateX(100%); opacity: 0; }
            to { transform: translateX(0); opacity: 1; }
        }
        
        @keyframes slideOut {
            from { transform: translateX(0); opacity: 1; }
            to { transform: translateX(100%); opacity: 0; }
        }
    `;
    document.head.appendChild(hintStyle);
    
    // Функция автоматического нажатия котика на кнопку
    function catAutoClick() {
        if (!isCatVisible) return;
        
        // Показываем подсказку
        showHint('🐱 Котик сам нажимает на кнопку!');
        
        // Анимация котика, идущего к кнопке
        cat.style.transition = 'all 1s ease-in-out';
        cat.style.transform = 'translateX(-50%) translateY(-20px) scale(0.8)';
        
        setTimeout(() => {
            // Котик "нажимает" на кнопку
            actionBtn.style.transform = 'scale(0.95)';
            actionBtn.style.boxShadow = '0 2px 10px rgba(0,0,0,0.3)';
            
            setTimeout(() => {
                // Возвращаем кнопку в нормальное состояние
                actionBtn.style.transform = 'scale(1)';
                actionBtn.style.boxShadow = '0 5px 15px rgba(0,0,0,0.2)';
                
                // Котик возвращается на место и прячется
                cat.style.transform = 'translateX(-50%) translateY(-20px) scale(1)';
                
                setTimeout(() => {
                    // Скрываем котика
                    hideCat();
                    // Закрываем коробку
                    closeBox();
                }, 500);
                
            }, 200);
            
        }, 1000);
    }
    
    console.log('🐱 Приложение "Котик в коробке" загружено!');
});
