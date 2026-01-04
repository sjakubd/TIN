const posts = [
    {
        title: "Nowy silnik V8 od BMW",
        content: "BMW oficjalnie pokazało nową generację silnika V8, która ma trafić do topowych modeli marki w najbliższych latach. Jednostka została gruntownie przeprojektowana – inżynierowie skupili się na zmniejszeniu masy, poprawie sprawności oraz spełnieniu coraz ostrzejszych norm emisji. Nowy V8 wykorzystuje zaawansowany system mild hybrid, który wspiera silnik podczas ruszania i przy przyspieszaniu. BMW podkreśla, że mimo zmian charakter jednostki pozostał typowo sportowy, a dźwięk nadal ma być jednym z jej największych atutów."
    },
    {
        title: "Czy auta elektryczne nadają się na długie trasy?",
        content: "Temat samochodów elektrycznych w trasie wciąż budzi sporo emocji. Z jednej strony producenci chwalą się coraz większymi zasięgami, z drugiej kierowcy obawiają się długiego ładowania i braku infrastruktury. W praktyce wiele zależy od modelu i planowania podróży. Nowoczesne elektryki potrafią przejechać autostradą ponad 400 kilometrów, a szybkie ładowarki pozwalają uzupełnić energię w kilkadziesiąt minut. Dla części kierowców to wystarczające, inni nadal wolą klasyczne silniki spalinowe."
    },
    {
        title: "Powrót manualnych skrzyń biegów?",
        content: "Przez lata wydawało się, że manualne skrzynie biegów całkowicie znikną z rynku. Automaty stały się szybsze, wygodniejsze i bardziej ekonomiczne. Mimo to coraz częściej słychać głosy, że część kierowców tęskni za większym zaangażowaniem w jazdę. Niektórzy producenci zaczynają to zauważać i oferują manual nawet w sportowych wersjach swoich modeli. To raczej nisza, ale bardzo wyraźna i skierowana do prawdziwych entuzjastów."
    },
    {
        title: "Najciekawsze premiery samochodowe 2026 roku",
        content: "Rok 2026 zapowiada się bardzo ciekawie pod względem premier motoryzacyjnych. Producenci stawiają zarówno na rozwój napędów elektrycznych, jak i na dopracowane konstrukcje spalinowe. Na rynku pojawią się nowe generacje popularnych modeli, a także kilka zupełnie nowych propozycji. Coraz większy nacisk kładziony jest na technologie wspomagające kierowcę oraz jakość wnętrza. Widać wyraźnie, że samochody mają być nie tylko środkiem transportu, ale też komfortową przestrzenią do codziennego użytku."
    },
    {
        title: "Diesel w 2026 – czy to nadal dobry wybór?",
        content: "Silniki wysokoprężne od lat są pod ostrzałem ze względu na ekologię, ale wciąż mają swoje zalety. Niskie spalanie w trasie i duży moment obrotowy sprawiają, że diesel nadal dobrze sprawdza się na długich dystansach. Nowoczesne jednostki są znacznie czystsze niż ich starsze odpowiedniki, choć bardziej skomplikowane w serwisie. Dla osób, które dużo jeżdżą poza miastem, diesel wciąż może być rozsądną i opłacalną opcją."
    }
];

const postsContainer = document.getElementById("posts");
const form = document.getElementById("postForm");
const showFormBtn = document.getElementById("showForm");
const titleInput = document.getElementById("title");
const contentInput = document.getElementById("content");

function renderPosts() {
    postsContainer.innerHTML = "";

    posts.forEach(post => {
        const article = document.createElement("article");
        article.classList.add("post");

        article.innerHTML = `
            <h2>${post.title}</h2>
            <p>${post.content}</p>
        `;

        postsContainer.appendChild(article);
    });
}

showFormBtn.addEventListener("click", () => {
    form.style.display = form.style.display === "none" ? "block" : "none";
});

form.addEventListener("submit", e => {
    e.preventDefault();

    posts.unshift({
        title: titleInput.value,
        content: contentInput.value
    });

    renderPosts();

    titleInput.value = "";
    contentInput.value = "";
    form.style.display = "none";
});

renderPosts();
