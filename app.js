const input = document.getElementById('todo-input');
const addBtn = document.getElementById('add-btn');
const list = document.getElementById('todo-list');

function addTask() {
  const v = input.value.trim();
  if (!v) return;
  const li = document.createElement('li');
  li.className = 'todo-item';
  const checkbox = document.createElement('input');
  checkbox.type = 'checkbox';
  checkbox.className = 'toggle';
  li.appendChild(checkbox);
  const text = document.createElement('div');
  text.className = 'todo-text';
  text.textContent = v;
  li.appendChild(text);
  list.appendChild(li);
  input.value = '';
  input.focus();
}

const form = document.getElementById('todo-form');
form.addEventListener('submit', (e) => { e.preventDefault(); addTask(); });
addBtn.addEventListener('click', addTask);
list.addEventListener('change', (e) => {
  if (e.target && e.target.matches('input.toggle')) {
    const li = e.target.closest('li');
    if (li) li.classList.toggle('completed', e.target.checked);
  }
});
