const sheet = document.getElementById("sheet");
const beats = [...document.querySelectorAll(".beat")];
const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

const show = (index) => {
    beats.forEach((beat, i) => beat.classList.toggle("on", i === index));
};

if (reduced) {
    sheet.classList.add("open", "away");
    show(beats.length - 1);
} else {
    window.setTimeout(() => sheet.classList.add("open"), 2400);
    window.setTimeout(() => {
        sheet.classList.add("away");
        show(0);
    }, 4100);
    window.setTimeout(() => show(1), 8800);
    window.setTimeout(() => show(2), 14200);
}
