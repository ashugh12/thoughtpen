export const getSeasonTheme = () => {
    const month = new Date().getMonth(); // 0-11

    // Winter / Holiday (Nov, Dec, Jan)
    if (month === 10 || month === 11 || month === 0) {
        return {
            name: 'Winter',
            colors: {
                primary: '#E0F7FA', // Icy Blue
                accent: '#006064', // Deep Cyan
                text: '#01579B',
                background: '#F0F4C3'
            },
            gradient: 'linear-gradient(135deg, #E0F7FA 0%, #E1F5FE 100%)',
            icon: '❄️'
        };
    }

    // Valentine (Feb)
    if (month === 1) {
        return {
            name: 'Valentine',
            colors: {
                primary: '#FFC2D1',
                accent: '#C9184A',
                text: '#590D22',
                background: '#FFF0F3'
            },
            gradient: 'linear-gradient(135deg, #FFC2D1 0%, #FF8FA3 100%)',
            icon: '❤️'
        };
    }

    // Spring (Mar, Apr, May)
    if (month >= 2 && month <= 4) {
        return {
            name: 'Spring',
            colors: {
                primary: '#DCEDC8',
                accent: '#558B2F',
                text: '#33691E',
                background: '#F1F8E9'
            },
            gradient: 'linear-gradient(135deg, #DCEDC8 0%, #AED581 100%)',
            icon: '🌸'
        };
    }

    // Summer (Jun, Jul, Aug)
    if (month >= 5 && month <= 7) {
        return {
            name: 'Summer',
            colors: {
                primary: '#FFF9C4',
                accent: '#FBC02D',
                text: '#F57F17',
                background: '#FFFDE7'
            },
            gradient: 'linear-gradient(135deg, #FFF9C4 0%, #FFF59D 100%)',
            icon: '☀️'
        };
    }

    // Autumn (Sep, Oct)
    return {
        name: 'Autumn',
        colors: {
            primary: '#FFE0B2',
            accent: '#E65100',
            text: '#BF360C',
            background: '#FFF3E0'
        },
        gradient: 'linear-gradient(135deg, #FFE0B2 0%, #FFCC80 100%)',
        icon: '🍂'
    };
};
