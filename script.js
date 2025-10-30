document.addEventListener('DOMContentLoaded', function() {
  const taskInput = document.querySelector('.header-input');
  const addButton = document.getElementById('add');
  const pendingList = document.getElementById('todo');
  const completedList = document.getElementById('completed');
  
  loadTasks();
  
  addButton.addEventListener('click', addTask);
  
  taskInput.addEventListener('keypress', function(e) {
    if (e.key === 'Enter') {
      e.preventDefault();
      addTask();
    }
  });
    
  function addTask() {
    const taskText = taskInput.value.trim();
    
    if (taskText === '') {
      alert('Поле ввода задачи пусто');
      return;
    }
    
    const taskItem = createTaskElement(taskText);
    pendingList.appendChild(taskItem);
    
    taskInput.value = '';
    taskInput.focus();
    
    saveTasks();
    }
    
    function createTaskElement(text, isCompleted = false) {
      const li = document.createElement('li');
      li.className = 'todo-item';
      
      li.innerHTML = `
        <span class="text-todo">${text}</span>
        <div class="todo-buttons">
          <button class="todo-remove"></button>
          <button class="todo-complete"></button>
        </div>
      `;
      
      if (isCompleted) {
        completedList.appendChild(li);
      }
        
      const completeBtn = li.querySelector('.todo-complete');
      const deleteBtn = li.querySelector('.todo-remove');
      
      completeBtn.addEventListener('click', function() {
        if (li.parentElement === pendingList) {
        completedList.appendChild(li);
        } else {
          pendingList.appendChild(li);
        }
      saveTasks();
    });
        
    deleteBtn.addEventListener('click', function() {
    if (confirm('Удалить эту задачу?')) {
        li.remove();
        saveTasks();
    }
    }); 
    return li;
  }
  
  function saveTasks() {
    const tasks = {
      pending: [],
      completed: []
    };
    document.querySelectorAll('#todo .todo-item').forEach(item => {
      tasks.pending.push(item.querySelector('.text-todo').textContent);
    });
    document.querySelectorAll('#completed .todo-item').forEach(item => {
      tasks.completed.push(item.querySelector('.text-todo').textContent);
    });
        
    localStorage.setItem('todoTasks', JSON.stringify(tasks));
  }
    
  function loadTasks() {
    const savedTasks = localStorage.getItem('todoTasks');
    
    if (savedTasks) {
      const tasks = JSON.parse(savedTasks);
      pendingList.innerHTML = '';
      completedList.innerHTML = '';
      tasks.pending.forEach(taskText => {
        const taskItem = createTaskElement(taskText, false);
        pendingList.appendChild(taskItem);
      });
        
      tasks.completed.forEach(taskText => {
        const taskItem = createTaskElement(taskText, true);
        completedList.appendChild(taskItem);
      });
    }
  }
});