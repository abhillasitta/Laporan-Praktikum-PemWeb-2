function toggleContent(element) {
    const content = element.nextElementSibling;
    if (confirm("Sembunyikan konten ini?")) {
        content.style.display = "none";
    } else {
        content.style.display = "block";
    }
}

function switchMode() {
    const body = document.body;
    body.classList.toggle("messy");
}
