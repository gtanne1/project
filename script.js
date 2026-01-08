// Navigation Functions
function showApp() {
    const user = document.getElementById('username').value;
    if (user === "") {
        alert("Please enter a username");
        return;
    }
    document.getElementById('login-screen').classList.add('hidden');
    document.getElementById('app-screen').classList.remove('hidden');
    document.body.style.background = "#f4f7f6"; // Change background for white index
}

function logout() {
    document.getElementById('app-screen').classList.add('hidden');
    document.getElementById('login-screen').classList.remove('hidden');
    document.body.style.background = "linear-gradient(135deg, #667eea 0%, #764ba2 100%)";
}

// Notes Logic
const notesContainer = document.getElementById('notes-container');

function addNote() {
    const titleInput = document.getElementById('note-title');
    const contentInput = document.getElementById('note-content');

    if (titleInput.value === "" || contentInput.value === "") {
        alert("Please fill in both fields");
        return;
    }

    const noteCard = document.createElement('div');
    noteCard.classList.add('note-card');

    noteCard.innerHTML = `
        <h3>${titleInput.value}</h3>
        <p>${contentInput.value}</p>
        <span class="delete-btn" onclick="this.parentElement.remove()">Delete</span>
    `;

    notesContainer.appendChild(noteCard);

    // Clear inputs
    titleInput.value = "";
    contentInput.value = "";
}