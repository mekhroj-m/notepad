const tarea = document.getElementById("textarea")

const typedtext = localStorage.getItem('type');
tarea.value = typedtext;

tarea.addEventListener('input', () => {
    localStorage.setItem('type', tarea.value)
});