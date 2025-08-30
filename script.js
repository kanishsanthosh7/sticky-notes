// Predefined random notes
const predefinedNotes = [
    "Remember to buy groceries: milk, eggs, and bread.",
    "Meeting with Alex tomorrow at 3 PM for the project update.",
    "Finish the design mockups for the new website.",
    "Call mom about the family gathering this weekend.",
    "Don't forget to send the email to HR about vacation leave.",
    "Workout: 30 minutes of cardio and 20 minutes of strength training."
];

// Function to create a new note
function addNote() {
    const container = document.querySelector('.container');

    // Create a new note
    const note = document.createElement('div');
    note.classList.add('note');

    // Create the content area for the note
    const contentArea = document.createElement('textarea');
    contentArea.classList.add('content');
    contentArea.placeholder = "Write your note here...";

    // Create delete button for the note
    const deleteButton = document.createElement('button');
    deleteButton.textContent = "Delete";
    deleteButton.onclick = () => note.remove();

    // Append content and button to the note
    note.appendChild(contentArea);
    note.appendChild(deleteButton);

    // Add the note to the container
    container.appendChild(note);
}

// Function to load predefined notes
function loadPredefinedNotes() {
    const container = document.querySelector('.container');

    // Loop through the predefined notes and add them to the container
    predefinedNotes.forEach(text => {
        const note = document.createElement('div');
        note.classList.add('note');

        const contentArea = document.createElement('textarea');
        contentArea.classList.add('content');
        contentArea.value = text;  // Set predefined text

        const deleteButton = document.createElement('button');
        deleteButton.textContent = "Delete";
        deleteButton.onclick = () => note.remove();

        note.appendChild(contentArea);
        note.appendChild(deleteButton);

        container.appendChild(note);
    });
}

// Load predefined notes when the page loads
window.onload = loadPredefinedNotes;