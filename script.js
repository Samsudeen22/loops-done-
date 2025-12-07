function generateWords() {
    let word = document.getElementById("wordInput").value;
    let show = document.getElementById("show");
    show.innerHTML = "";
    if (!word) {
        show.innerHTML = `<p style="color: red;">Please enter a word!</p>`;
        return;
    }
    for (let i = 1; i <= 700; i++) {
        show.innerHTML += `<p c/lass="word">${word}</p>`;
    }
}