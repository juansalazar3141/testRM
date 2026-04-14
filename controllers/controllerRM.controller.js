import { persona } from "../data.js";
import { calculateRM } from "../services/serviceRM.service.js";

export const controllerRM = (req, res) => {
    const resultados = calculateRM(persona);
    let cards = "";

    resultados.forEach((r) => {
        cards += `
            <div class="card">
                <h2>${r.nombre}</h2>
                <div class="result-grid">
                    <p><strong>Epley:</strong> ${r.Epley}</p>
                    <p><strong>Brzycki:</strong> ${r.Brzicki}</p>
                    <p><strong>Lombardi:</strong> ${r.Lombardi}</p>
                    <p><strong>Lander:</strong> ${r.Lander}</p>
                    <p><strong>O'Connor:</strong> ${r.Oconnor}</p>
                    <p><strong>Mayhew:</strong> ${r.Mayhew}</p>
                    <p><strong>Wathen:</strong> ${r.Wathen}</p>
                    <p><strong>Baechle:</strong> ${r.Baechle}</p>
                </div>
            </div>
        `;
    });

    const html = `
        <!DOCTYPE html>
        <html lang="es">
        <head>
            <meta charset="UTF-8">
            <meta name="viewport" content="width=device-width, initial-scale=1.0">
            <title>Resultados RM</title>
            <style>
                body {
                    font-family: Arial, sans-serif;
                    background-color: #f4f6f8;
                    margin: 0;
                    padding: 30px;
                }

                h1 {
                    text-align: center;
                    color: #333;
                    margin-bottom: 30px;
                }

                .container {
                    max-width: 900px;
                    margin: auto;
                }

                .card {
                    background: white;
                    padding: 20px;
                    margin-bottom: 20px;
                    border-radius: 12px;
                    box-shadow: 0 4px 10px rgba(0,0,0,0.1);
                }

                .card h2 {
                    margin-top: 0;
                    color: #2c3e50;
                }

                .result-grid {
                    display: grid;
                    grid-template-columns: repeat(2, 1fr);
                    gap: 10px;
                }

                p {
                    margin: 8px 0;
                    padding: 10px;
                    background: #f8f9fa;
                    border-radius: 8px;
                }

                strong {
                    color: #34495e;
                }
            </style>
        </head>
        <body>
            <div class="container">
                <h1>Resultados de Fórmulas RM</h1>
                ${cards}
            </div>
        </body>
        </html>
    `;

    res.send(html);
};