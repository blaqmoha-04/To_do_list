const days   = ['Sunday','Monday','Tuesday','Wednesday','Thursday','Friday','Saturday'];
const months = ['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'];
const now    = new Date();

document.getElementById('date-label').textContent =
  days[now.getDay()] + ', ' + months[now.getMonth()] + ' ' + now.getDate();

let tasks  = JSON.parse(localStorage.getItem('tasks') || '[]');
let filter = 'all';

function save() {
  localStorage.setItem('tasks', JSON.stringify(tasks));
}

function render() {
  const list   = document.getElementById('task-list');
  const empty  = document.getElementById('empty-state');
  const footer = document.getElementById('footer');
  const count  = document.getElementById('count');

  const visible = tasks.filter(t => {
    if (filter === 'active') return !t.done;
    if (filter === 'done')   return  t.done;
    return true;
  });

  list.innerHTML = '';

  visible.forEach(t => {
    const item = document.createElement('div');
    item.className = 'task' + (t.done ? ' done' : '');

    const check = document.createElement('button');
    check.className = 'check-btn';
    check.innerHTML = `<svg width="10" height="8" viewBox="0 0 10 8" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path d="M1 4L3.8 7L9 1" stroke="white" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/>
    </svg>`;
    check.addEventListener('click', () => {
      const idx = tasks.findIndex(x => x.id === t.id);
      tasks[idx].done = !tasks[idx].done;
      save();
      render();
    });

    const text = document.createElement('span');
    text.className = 'task-text';
    text.textContent = t.text;

    const del = document.createElement('button');
    del.className = 'delete-btn';
    del.innerHTML = `<svg width="14" height="14" viewBox="0 0 14 14" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path d="M2 2L12 12M12 2L2 12" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"/>
    </svg>`;
    del.addEventListener('click', () => {
      tasks = tasks.filter(x => x.id !== t.id);
      save();
      render();
    });

    item.appendChild(check);
    item.appendChild(text);
    item.appendChild(del);
    list.appendChild(item);
  });

  const total       = tasks.length;
  const activeCount = tasks.filter(t => !t.done).length;

  empty.classList.toggle('hidden', visible.length !== 0);
  footer.classList.toggle('hidden', total === 0);

  if (total > 0) count.textContent = activeCount + ' left';
}

function addTask() {
  const input = document.getElementById('task-input');
  const text  = input.value.trim();
  if (!text) return;
  tasks.unshift({ id: Date.now(), text, done: false });
  save();
  render();
  input.value = '';
  input.focus();
}

document.getElementById('add-btn').addEventListener('click', addTask);

document.getElementById('task-input').addEventListener('keydown', e => {
  if (e.key === 'Enter') addTask();
});

document.querySelectorAll('.filters button').forEach(btn => {
  btn.addEventListener('click', () => {
    document.querySelectorAll('.filters button').forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    filter = btn.dataset.filter;
    render();
  });
});

document.getElementById('clear-btn').addEventListener('click', () => {
  tasks = tasks.filter(t => !t.done);
  save();
  render();
});

render();
