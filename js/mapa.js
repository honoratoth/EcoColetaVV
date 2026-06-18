const mapa = L.map('map').setView(
    [-20.3417, -40.2865],
    13
);

L.tileLayer(
    'https://tile.openstreetmap.org/{z}/{x}/{y}.png',
    {
        attribution: 'OpenStreetMap'
    }
).addTo(mapa);

let ecopontos = [];

function calcularDistancia(
    lat1,
    lon1,
    lat2,
    lon2
) {

    const R = 6371;

    const dLat =
        (lat2 - lat1) * Math.PI / 180;

    const dLon =
        (lon2 - lon1) * Math.PI / 180;

    const a =
        Math.sin(dLat / 2) *
        Math.sin(dLat / 2) +

        Math.cos(lat1 * Math.PI / 180) *
        Math.cos(lat2 * Math.PI / 180) *

        Math.sin(dLon / 2) *
        Math.sin(dLon / 2);

    const c =
        2 * Math.atan2(
            Math.sqrt(a),
            Math.sqrt(1 - a)
        );

    return R * c;
}

fetch('dados/pontos-coleta.json')

.then(resposta => resposta.json())

.then(pontos => {

    ecopontos = pontos;

    pontos.forEach(ponto => {

        L.marker(
            [ponto.lat, ponto.lon]
        )
        .addTo(mapa)
        .bindPopup(
            `<b>${ponto.nome}</b><br>${ponto.bairro}`
        );

    });

    localizarUsuario();

});

function localizarUsuario() {

    if (!navigator.geolocation) {

        return;

    }

    navigator.geolocation.getCurrentPosition(

        function(pos) {

            const usuarioLat =
                pos.coords.latitude;

            const usuarioLon =
                pos.coords.longitude;

            L.marker([
                usuarioLat,
                usuarioLon
            ])
            .addTo(mapa)
            .bindPopup(
                '📍 Você está aqui'
            )
            .openPopup();

            let menorDistancia =
                Infinity;

            let ecopontoMaisProximo =
                null;

            ecopontos.forEach(ponto => {

                const distancia =
                    calcularDistancia(
                        usuarioLat,
                        usuarioLon,
                        ponto.lat,
                        ponto.lon
                    );

                if (
                    distancia <
                    menorDistancia
                ) {

                    menorDistancia =
                        distancia;

                    ecopontoMaisProximo =
                        ponto;

                }

            });

            document
                .getElementById(
                    'resultado'
                )
                .innerHTML =

                `
                ♻️ <strong>${ecopontoMaisProximo.nome}</strong>
                <br><br>
                📏 Distância:
                ${menorDistancia.toFixed(2)} km
                `;

        }

    );

}