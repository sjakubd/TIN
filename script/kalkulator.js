document.addEventListener('DOMContentLoaded', function () {
    const form = document.getElementById('form-kalkulator');
    const wynikDiv = document.getElementById('wynik');

    form.addEventListener('submit', function (e) {
        e.preventDefault();

        const paliwo = parseFloat(document.getElementById('paliwo').value);
        const kilometry = parseFloat(document.getElementById('kilometry').value);

        if (isNaN(paliwo) || isNaN(kilometry) || paliwo <= 0 || kilometry <= 0) {
            wynikDiv.innerHTML = '<p style="color: red;">Proszę podać poprawne wartości większe od zera.</p>';
            return;
        }

        const spalanie = (paliwo / kilometry) * 100;

        const spalanieZaokraglone = spalanie.toFixed(1);

        wynikDiv.innerHTML = `
            <p id="wynik-spalanie">
                Twoje auto spaliło średnio <b>${spalanieZaokraglone} l/100 km</b>
            </p>
            <p id="szczegoly">
                Na przejechane ${kilometry} km zużyto ${paliwo} l paliwa.
            </p>
        `;
    });
});