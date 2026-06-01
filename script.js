const inNome = document.getElementById("in-nome");
const inCor = document.getElementById("in-cor");

const cardNome = document.getElementById("card-nome");
const cardPreview = document.getElementById("card-preview");

inNome.addEventListener("input", function () {
    cardNome.textContent = inNome.value;
});

inCor.addEventListener("input", function () {
    cardPreview.style.backgroundColor = inCor.value;
});

cardPreview.addEventListener("contextmenu", function (e) {
    e.preventDefault();
    cardPreview.classList.toggle("pontilhado");
});