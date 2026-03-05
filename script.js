// Beginner-friendly JavaScript demonstrating DOM, events, arrays, and localStorage.

// Variables: query important DOM elements once
const darkToggle = document.getElementById('darkToggle');
const toggleAboutBtn = document.getElementById('toggleAboutBtn');
const aboutSection = document.getElementById('about');

// Slider variables
const sliderImage = document.getElementById('sliderImage');
const prevBtn = document.getElementById('prevBtn');
const nextBtn = document.getElementById('nextBtn');
const images = ['images/photo1.svg','images/photo2.svg','images/photo3.svg'];
let currentIndex = 0;

// To-do list variables
const taskInput = document.getElementById('taskInput');
const addTaskBtn = document.getElementById('addTaskBtn');
const taskListEl = document.getElementById('taskList');
let tasks = []; // array to store tasks

// Contact form variables
const contactForm = document.getElementById('contactForm');
const nameInput = document.getElementById('name');
const emailInput = document.getElementById('email');
const messageInput = document.getElementById('message');
const nameError = document.getElementById('nameError');
const emailError = document.getElementById('emailError');
const messageError = document.getElementById('messageError');
const formSuccess = document.getElementById('formSuccess');

/* ------------------- Dark mode ------------------- */
function loadDarkMode(){
  const saved = localStorage.getItem('portfolio-dark-mode');
  if(saved === 'true') document.body.classList.add('dark-mode');
}

function toggleDarkMode(){
  document.body.classList.toggle('dark-mode');
  const isDark = document.body.classList.contains('dark-mode');
  localStorage.setItem('portfolio-dark-mode', isDark);
}

darkToggle.addEventListener('click', toggleDarkMode);
loadDarkMode();

/* ------------------- About show/hide ------------------- */
function toggleAbout(){
  // Use classList.toggle for show/hide simplicity
  aboutSection.classList.toggle('hidden');
  // provide accessible text change
  toggleAboutBtn.textContent = aboutSection.classList.contains('hidden') ? 'Show About' : 'Hide About';
}
toggleAboutBtn.addEventListener('click', toggleAbout);

/* ------------------- Image slider ------------------- */
function showImage(index){
  // wrap around index
  currentIndex = (index + images.length) % images.length;
  sliderImage.src = images[currentIndex];
}

function nextImage(){ showImage(currentIndex + 1); }
function prevImage(){ showImage(currentIndex - 1); }

nextBtn.addEventListener('click', nextImage);
prevBtn.addEventListener('click', prevImage);

// Initialize slider image
showImage(0);

/* ------------------- To-Do List ------------------- */
function saveTasks(){
  localStorage.setItem('portfolio-tasks', JSON.stringify(tasks));
}

function loadTasks(){
  const raw = localStorage.getItem('portfolio-tasks');
  if(raw) tasks = JSON.parse(raw);
  renderTasks();
}

function renderTasks(){
  // Clear existing
  taskListEl.innerHTML = '';
  tasks.forEach((task, idx) => {
    const li = document.createElement('li');
    li.textContent = task;
    const removeBtn = document.createElement('button');
    removeBtn.textContent = 'Remove';
    removeBtn.addEventListener('click', () => {
      tasks.splice(idx,1);
      saveTasks();
      renderTasks();
    });
    li.appendChild(removeBtn);
    taskListEl.appendChild(li);
  });
}

function addTask(){
  const text = taskInput.value.trim();
  if(!text) return; // ignore empty
  tasks.push(text);
  taskInput.value = '';
  saveTasks();
  renderTasks();
}

addTaskBtn.addEventListener('click', addTask);
taskInput.addEventListener('keypress', (e)=>{ if(e.key === 'Enter') addTask(); });
loadTasks();

/* ------------------- Contact form validation ------------------- */
function clearErrors(){
  nameError.textContent = '';
  emailError.textContent = '';
  messageError.textContent = '';
  formSuccess.textContent = '';
}

function validateForm(){
  clearErrors();
  let valid = true;
  // Name cannot be empty
  if(nameInput.value.trim() === ''){
    nameError.textContent = 'Name cannot be empty';
    valid = false;
  }
  // Email must contain '@'
  if(!emailInput.value.includes('@')){
    emailError.textContent = 'Please enter a valid email';
    valid = false;
  }
  // Message at least 10 characters
  if(messageInput.value.trim().length < 10){
    messageError.textContent = 'Message must be at least 10 characters';
    valid = false;
  }
  return valid;
}

contactForm.addEventListener('submit', function(e){
  e.preventDefault(); // always prevent and only submit when valid
  if(validateForm()){
    // Show a success message — in real site you'd send to a server
    formSuccess.textContent = 'Thanks! Your message was sent.';
    contactForm.reset();
  }
});

/* ------------------- Reusable helpers example ------------------- */
// small utility to attach event to id, demonstrates functions and reuse
function on(id, event, fn){
  const el = document.getElementById(id);
  if(el) el.addEventListener(event, fn);
}

// Example usage of the reusable helper (already used earlier but kept for demonstration)
on('darkToggle','click', ()=>{} );

// End of script
