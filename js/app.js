// ============================================
// 🌤️ API DEL CLIMA (Open-Meteo - Gratuita)
// ============================================

async function obtenerClima() {
    try {
        // Coordenadas de Ciudad de México (cámbialas por tu ciudad)
        const lat = 19.4326;
        const lon = -99.1332;

        const url = `https://api.open-meteo.com/v1/forecast?latitude=${lat}&longitude=${lon}&current_weather=true&timezone=America/Mexico_City`;

        const respuesta = await fetch(url);
        const datos = await respuesta.json();

        const clima = datos.current_weather;
        const temperatura = clima.temperature;
        const codigoClima = clima.weathercode;

        // Convertir código de clima a emoji y descripción
        const infoClima = traducirClima(codigoClima);

        // Mostrar en la página
        document.getElementById("clima-icono").textContent = infoClima.emoji;
        document.getElementById("clima-temp").textContent = `${temperatura}°C`;
        document.getElementById("clima-desc").textContent = infoClima.descripcion;
        document.getElementById("clima-viento").textContent = `${clima.windspeed} km/h`;

        // Cambiar color de fondo según clima
        const tarjetaClima = document.getElementById("tarjeta-clima");
        if (temperatura > 30) {
            tarjetaClima.className = "bg-gradient-to-br from-orange-100 to-yellow-100 border border-orange-200 p-6 rounded-2xl shadow-lg";
        } else if (temperatura > 20) {
            tarjetaClima.className = "bg-gradient-to-br from-green-100 to-emerald-100 border border-green-200 p-6 rounded-2xl shadow-lg";
        } else {
            tarjetaClima.className = "bg-gradient-to-br from-blue-100 to-cyan-100 border border-blue-200 p-6 rounded-2xl shadow-lg";
        }

    } catch (error) {
        console.error("Error al obtener el clima:", error);
        document.getElementById("clima-desc").textContent = "No se pudo cargar el clima";
    }
}

function traducirClima(codigo) {
    const climas = {
        0:  { emoji: "☀️", descripcion: "Día soleado, ¡perfecto para jugar afuera!" },
        1:  { emoji: "🌤️", descripcion: "Mayormente despejado, ¡buen día para actividades!" },
        2:  { emoji: "⛅", descripcion: "Parcialmente nublado, clima agradable" },
        3:  { emoji: "☁️", descripcion: "Nublado, llevar abrigo ligero" },
        45: { emoji: "🌫️", descripcion: "Neblina, precaución en salidas" },
        48: { emoji: "🌫️", descripcion: "Neblina con escarcha" },
        51: { emoji: "🌦️", descripcion: "Llovizna ligera, llevar impermeable" },
        53: { emoji: "🌦️", descripcion: "Llovizna moderada" },
        55: { emoji: "🌧️", descripcion: "Llovizna densa, actividades en interior" },
        61: { emoji: "🌧️", descripcion: "Lluvia ligera" },
        63: { emoji: "🌧️", descripcion: "Lluvia moderada, día de actividades internas" },
        65: { emoji: "🌧️", descripcion: "Lluvia intensa, quedarse en interior" },
        71: { emoji: "❄️", descripcion: "Nieve ligera" },
        73: { emoji: "❄️", descripcion: "Nieve moderada" },
        75: { emoji: "❄️", descripcion: "Nieve intensa" },
        80: { emoji: "🌦️", descripcion: "Chubascos ligeros" },
        81: { emoji: "🌧️", descripcion: "Chubascos moderados" },
        82: { emoji: "⛈️", descripcion: "Chubascos fuertes" },
        95: { emoji: "⛈️", descripcion: "Tormenta eléctrica, ¡quedarse en interior!" },
        96: { emoji: "⛈️", descripcion: "Tormenta con granizo" },
        99: { emoji: "⛈️", descripcion: "Tormenta fuerte con granizo" }
    };

    return climas[codigo] || { emoji: "🌡️", descripcion: "Clima variable" };
}


// ============================================
// 💬 API DE FRASES MOTIVACIONALES (Quotable)
// ============================================

async function obtenerFrase() {
    try {
        const url = "https://api.quotable.io/quotes/random?tags=wisdom|education|life|inspirational";

        const respuesta = await fetch(url);
        const datos = await respuesta.json();

        // La API devuelve un array, tomamos la primera frase
        const frase = datos[0];

        document.getElementById("frase-texto").textContent = `"${frase.content}"`;
        document.getElementById("frase-autor").textContent = `— ${frase.author}`;

    } catch (error) {
        console.error("Error al obtener la frase:", error);

        // Frases de respaldo por si la API falla
        const frasesRespaldo = [
            { texto: "Los niños son el recurso más importante del mundo.", autor: "John F. Kennedy" },
            { texto: "Educar la mente sin educar el corazón no es educar en absoluto.", autor: "Aristóteles" },
            { texto: "Cada niño es un artista. El problema es cómo seguir siendo artista cuando crece.", autor: "Pablo Picasso" },
            { texto: "El juego es la forma más alta de investigación.", autor: "Albert Einstein" }
        ];

        const aleatoria = frasesRespaldo[Math.floor(Math.random() * frasesRespaldo.length)];
        document.getElementById("frase-texto").textContent = `"${aleatoria.texto}"`;
        document.getElementById("frase-autor").textContent = `— ${aleatoria.autor}`;
    }
}


// ============================================
// 🚀 INICIALIZAR TODO AL CARGAR LA PÁGINA
// ============================================

document.addEventListener("DOMContentLoaded", () => {
    obtenerClima();
    obtenerFrase();

    // Actualizar clima cada 30 minutos
    setInterval(obtenerClima, 1800000);

    // Cambiar frase cada 60 segundos
    setInterval(obtenerFrase, 60000);
});