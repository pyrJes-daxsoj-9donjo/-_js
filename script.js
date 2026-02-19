let notes = [];
let nextId = 1;

const noteInput = document.getElementById('noteInput');
const errorMessage = document.getElementById('errorMessage');
const addButton = document.getElementById('addButton');
const notesList = document.getElementById('notesList');

function renderNotes() {
    notesList.innerHTML = '';
    
    notes.forEach(note => {
        const li = document.createElement('li');
        li.textContent = note.text;
        
        const deleteBtn = document.createElement('button');
        deleteBtn.textContent = 'Удалить';
        deleteBtn.classList.add('delete-btn');
        
        deleteBtn.addEventListener('click', function() {
            notes = notes.filter(item => item.id !== note.id);
            renderNotes();
        });
        
        li.appendChild(deleteBtn);
        notesList.appendChild(li);
    });
}

addButton.addEventListener('click', function() {
    const noteText = noteInput.value.trim();
    errorMessage.textContent = '';
    
    if (noteText === '') {
        errorMessage.textContent = 'Заметка не может быть пустой';
        return;
    }
    
    if (noteText.length < 3) {
        errorMessage.textContent = 'Заметка должна содержать не менее 3 символов';
        return;
    }
    
    const newNote = {
        id: nextId++,
        text: noteText
    };
    
    notes.push(newNote);
    renderNotes();
    noteInput.value = '';
});

noteInput.addEventListener('keypress', function(event) {
    if (event.key === 'Enter') {
        addButton.click();
    }
});