// script.js - Visualización de la distribución binomial (n=7, p=0.4)
// Muestra la función de masa de probabilidad y destaca la barra en x=5

const n = 7;
const p = 0.4;
const q = 1 - p; // 0.6

// Función para calcular el coeficiente binomial (combinaciones)
function comb(n, k) {
    if (k < 0 || k > n) return 0;
    let res = 1;
    for (let i = 1; i <= k; i++) {
        res = res * (n - k + i) / i;
    }
    return Math.round(res);
}

// Calcular la probabilidad para cada k de 0 a n
const xValues = [];
const yValues = [];

for (let k = 0; k <= n; k++) {
    const coef = comb(n, k);
    const prob = coef * Math.pow(p, k) * Math.pow(q, n - k);
    xValues.push(k);
    yValues.push(prob);
}

// Traza principal: todas las barras
const traceBarras = {
    x: xValues,
    y: yValues,
    type: 'bar',
    name: 'P(X = k)',
    marker: {
        color: '#3498db',
        line: { width: 1, color: '#2c3e50' }
    },
    text: yValues.map(v => v.toFixed(4)),
    textposition: 'outside',
    textfont: { size: 10 }
};

// Resaltar la barra en k=5 con color diferente
// Para ello, creamos una segunda traza con solo el valor en k=5
const xHighlight = [5];
const yHighlight = [yValues[5]];

const traceHighlight = {
    x: xHighlight,
    y: yHighlight,
    type: 'bar',
    name: 'P(X = 5) = 0.0774',
    marker: {
        color: '#e67e22',
        line: { width: 1, color: '#d35400' }
    },
    text: [yValues[5].toFixed(4)],
    textposition: 'outside',
    textfont: { size: 11, color: '#e67e22' }
};

// Diseño del gráfico
const layout = {
    title: 'Distribución binomial: número de trabajadores con turno nocturno (n=7, p=0.4)',
    xaxis: {
        title: 'Número de trabajadores (k)',
        tickvals: [0, 1, 2, 3, 4, 5, 6, 7],
        dtick: 1,
        gridcolor: '#ddd'
    },
    yaxis: {
        title: 'Probabilidad',
        range: [0, Math.max(...yValues) * 1.15],
        gridcolor: '#ddd'
    },
    bargap: 0.2,
    legend: {
        x: 0.7,
        y: 0.95,
        bgcolor: 'rgba(255,255,255,0.8)',
        bordercolor: '#ccc',
        borderwidth: 1
    },
    annotations: [
        {
            x: 5,
            y: yValues[5] + 0.01,
            xref: 'x',
            yref: 'y',
            text: '7.74%',
            showarrow: false,
            font: { size: 11, color: '#e67e22', weight: 'bold' }
        }
    ]
};

Plotly.newPlot('grafico', [traceBarras, traceHighlight], layout);