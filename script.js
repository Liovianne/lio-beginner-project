document.addEventListener('DOMContentLoaded', () => {
    loadHabits();
    document.getElementById('habit-form').addEventListener('submit', addHabit);
});

function loadHabits() {
    const habits = getHabits();
    const habitsList = document.getElementById('habits-list');
    habitsList.innerHTML = '';
    habits.forEach((habit, index) => {
        const habitDiv = createHabitElement(habit, index);
        habitsList.appendChild(habitDiv);
    });
}

function createHabitElement(habit, index) {
    const div = document.createElement('div');
    div.className = 'habit';
    div.innerHTML = `<h3>${habit.name}</h3><div class="days"></div>`;
    const daysDiv = div.querySelector('.days');
    
    const today = new Date();
    for (let i = 6; i >= 0; i--) {
        const date = new Date(today);
        date.setDate(today.getDate() - i);
        const dateStr = date.toISOString().split('T')[0];
        const dayName = date.toLocaleDateString('en-US', { weekday: 'short' });
        
        const dayDiv = document.createElement('div');
        dayDiv.className = 'day';
        dayDiv.innerHTML = `
            <label>${dayName}</label>
            <input type="checkbox" class="checkbox" data-date="${dateStr}" data-index="${index}" ${habit.completedDates.includes(dateStr) ? 'checked' : ''}>
        `;
        daysDiv.appendChild(dayDiv);
    }
    
    // Add event listeners to checkboxes
    div.querySelectorAll('.checkbox').forEach(checkbox => {
        checkbox.addEventListener('change', toggleHabit);
    });
    
    return div;
}

function addHabit(e) {
    e.preventDefault();
    const name = document.getElementById('habit-name').value.trim();
    if (name) {
        const habits = getHabits();
        habits.push({ name, completedDates: [] });
        saveHabits(habits);
        document.getElementById('habit-name').value = '';
        loadHabits();
    }
}

function toggleHabit(e) {
    const checkbox = e.target;
    const date = checkbox.dataset.date;
    const index = parseInt(checkbox.dataset.index);
    const habits = getHabits();
    const habit = habits[index];
    if (checkbox.checked) {
        if (!habit.completedDates.includes(date)) {
            habit.completedDates.push(date);
        }
    } else {
        habit.completedDates = habit.completedDates.filter(d => d !== date);
    }
    saveHabits(habits);
}

function getHabits() {
    const habits = localStorage.getItem('habits');
    return habits ? JSON.parse(habits) : [];
}

function saveHabits(habits) {
    localStorage.setItem('habits', JSON.stringify(habits));
}