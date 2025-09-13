# Полное описание актуального состояния приложения

При программировании почти чего угодно нужно описать его полное состояние. 

Для Сада Линденмайера этот состояние небольшое и можно описать его в явном виде в целях хранения/отображения/передачи/констистентности приложения.

## Название фигуры

```typescript
export interface {
    name: string;                 // Название фигуры
}
```

Пример: 

```typescript
{
    name: 'Дерево Пифагора',               // Название фигуры
}
```

## Аксиома, правила и текущая итерация

Это необходимая и достаточная информация для формирования строки правила для черепашки.

Проще хранить явно её именно в таком виде, вычисляя строку правила по необходимости

```typescript
export interface {
    axiom: string; // Аксиома (начальная строка)
    rules: Rules;  // Правила переписывания для каждого символа
    iteration: number; // Текущая итерация
}

interface Rules {
    [key: string]: string;
}
```

Пример

```typescript
{
    axiom: 'L',
    rules: {
        'L': 'B[+L]-L',
        'B': 'BB',
    },
    iteration: 3.5,
}
```

## Правила отрисовки

```typescript
export interface {
    stepAngle: number;            // Угол поворота черепашки (в градусах)
    drawOptions: {[key: string]: DrawOptions}; // Индивидуальные правила рисования правил с заглавными буквами
}

interface Rules {
    [key: string]: string;
}
```

Пример

```typescript
{
    stepAngle: 45,
    drawOptions: {
        'L': { color: '#00ff00', lineWidth: 2, step: 1},
        'B': { color: '#2c1d00', lineWidth: 2, step: 1},
    },
}
```



```typescript

    interface LSystemModelState {
        name: string;                 // Название фигуры
        axiom: string;                // Аксиома (начальная строка)
        rules: Rules; // Правила переписывания для каждого символа
        stepAngle: number;            // Угол поворота черепашки (в градусах)
        drawOptions: {[key: string]: DrawOptions}; // Индивидуальные правила рисования правил с заглавными буквами
        camera: Camera; 
        power: number;                // Скорость отдаления камеры в процессе роста
        iteration: number; // Количество итераций
        iterations_max: number // Максимальное количество итераций
    }

    interface Rules {
        [key: string]: string;
    }

    interface DrawOptions {
        color: string, // Цвет линии
        lineWidth: number, // Толщина линии
        step: number, // длина шага в относительных единицах
    }

    interface Camera {
        x: number; // смещение камеры по X (в относительных единицах)
        y: number; // смещение камеры по Y (в относительных единицах)
        angle: number; // угол поворота камеры
        scale: number; // масштаб камеры (1 = стандартный)
    }

```



    {
        name: 'Дерево Пифагора',
        axiom: 'L',
        stepAngle: 45,
        rules: {
            'L': 'B[+L]-L',
            'B': 'BB',
        },
        drawOptions: {
            'L': { color: '#00ff00', lineWidth: 2, step: 1},
            'B': { color: '#2c1d00', lineWidth: 2, step: 1},
        },
        camera: { x: 0, y: 0, angle: -90, scale:1 },
        power:2,
        iterations: 3,
        iterations_max: 10,
    },
