/**
 * seasonManager.js
 * Manages seasonal themes, colors, and asset detection logic.
 */

export const seasons = {
    spring: {
        name: 'Spring',
        icon: '🌸',
        months: [2, 3, 4], // Mar, Apr, May (0-indexed: 2,3,4? No, Jan=0. So Mar=2, Apr=3, May=4)
        colors: {
            primary: "#DCEDC8",
            secondary: "#98D8C8",
            accent: "#558B2F",
            text: "#33691E",
            background: "#F1F8E9"
        },
        gradient: 'linear-gradient(135deg, #DCEDC8 0%, #AED581 100%)'
    },
    summer: {
        name: 'Summer',
        icon: '☀️',
        months: [5, 6, 7], // Jun, Jul, Aug
        colors: {
            primary: "#FFF9C4",
            secondary: "#4ECDC4",
            accent: "#FBC02D",
            text: "#F57F17",
            background: "#FFFDE7"
        },
        gradient: 'linear-gradient(135deg, #FFF9C4 0%, #FFF59D 100%)'
    },
    autumn: {
        name: 'Autumn',
        icon: '🍂',
        months: [8, 9, 10], // Sep, Oct, Nov
        colors: {
            primary: "#FFE0B2",
            secondary: "#8B4513",
            accent: "#E65100",
            text: "#BF360C",
            background: "#FFF3E0"
        },
        gradient: 'linear-gradient(135deg, #FFE0B2 0%, #FFCC80 100%)'
    },
    winter: {
        name: 'Winter',
        icon: '❄️',
        months: [11, 0, 1], // Dec, Jan, Feb
        colors: {
            primary: "#E0F7FA",
            secondary: "#E8F8F5",
            accent: "#006064",
            text: "#01579B",
            background: "#E1F5FE"
        },
        gradient: 'linear-gradient(135deg, #E0F7FA 0%, #B3E5FC 100%)'
    }
};

export const getCurrentSeason = () => {
    const month = new Date().getMonth();

    if (seasons.winter.months.includes(month)) return seasons.winter;
    if (seasons.spring.months.includes(month)) return seasons.spring;
    if (seasons.summer.months.includes(month)) return seasons.summer;
    if (seasons.autumn.months.includes(month)) return seasons.autumn;

    return seasons.spring; // Fallback
};


