import type { LSystemModelState } from '@/types';

/**
 * Кодирует конфигурацию L-системы в base64 строку для URL
 */
export function encodeLSystemToUrl(config: Partial<LSystemModelState>): string {
    try {
        // Сохраняем все поля конфигурации, включая пользовательское название
        const jsonString = JSON.stringify(config);
        return btoa(encodeURIComponent(jsonString));
    } catch (error) {
        console.error('Ошибка при кодировании конфигурации:', error);
        return '';
    }
}

/**
 * Декодирует конфигурацию L-системы из base64 строки URL
 */
export function decodeLSystemFromUrl(encodedConfig: string): Partial<LSystemModelState> | null {
    try {
        const jsonString = decodeURIComponent(atob(encodedConfig));
        const config = JSON.parse(jsonString);

        // Валидация основных полей
        if (typeof config.axiom !== 'string' ||
            typeof config.stepAngle !== 'number' ||
            typeof config.rules !== 'object' ||
            typeof config.camera !== 'object') {
            throw new Error('Некорректная структура конфигурации');
        }

        return config;
    } catch (error) {
        console.error('Ошибка при декодировании конфигурации:', error);
        return null;
    }
}

/**
 * Генерирует полный URL с закодированной конфигурацией
 */
export function generateLSystemUrl(config: LSystemModelState): string {
    const encodedConfig = encodeLSystemToUrl(config);
    if (!encodedConfig) return '';

    const baseUrl = window.location.origin + window.location.pathname;
    return `${baseUrl}?config=${encodedConfig}`;
}

/**
 * Читает конфигурацию из URL параметров
 */
export function readLSystemFromUrl(): Partial<LSystemModelState> | null {
    const urlParams = new URLSearchParams(window.location.search);
    const encodedConfig = urlParams.get('config');

    if (!encodedConfig) return null;

    return decodeLSystemFromUrl(encodedConfig);
}

/**
 * Копирует URL в буфер обмена
 */
export function copyUrlToClipboard(url: string): Promise<void> {
    return navigator.clipboard.writeText(url);
}

/**
 * Создает дефолтную конфигурацию для новой L-системы
 */
export function createDefaultLSystem(): LSystemModelState {
    return {
        name: 'Новая L-система',
        axiom: 'F',
        stepAngle: 90,
        rules: {
            'F': 'F+F-F-F+F',
        },
        drawOptions: {
            'F': { color: '#000000', lineWidth: 2, step: 1 },
        },
        camera: { x: 0, y: 0, angle: 0, scale: 1 },
        power: 2,
        iteration: 1,
        iterations_max: 10,
    };
}

/**
 * Объединяет существующую конфигурацию с новой из URL
 */
export function mergeLSystemConfigs(existing: LSystemModelState, fromUrl: Partial<LSystemModelState>): LSystemModelState {
    return {
        ...existing,
        ...fromUrl,
        // Убеждаемся, что обязательные поля присутствуют
        name: fromUrl.name || existing.name || 'Загруженная L-система',
    };
}
