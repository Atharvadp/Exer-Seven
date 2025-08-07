document.addEventListener('DOMContentLoaded', () => {

    const quotes = [ "The only bad workout is the one that didn’t happen.", "Your body can stand almost anything. It’s your mind that you have to convince.", "Success isn’t always about greatness. It’s about consistency. Consistent hard work leads to success.", "The last three or four reps is what makes the muscle grow.", "The pain you feel today will be the strength you feel tomorrow.", "We are what we repeatedly do. Excellence then is not an act but a habit.", "You don’t have to be extreme, just consistent.", "The clock is ticking. Are you becoming the person you want to be?", "Don’t count the days, make the days count.", "Strive for progress, not perfection.", "Strength does not come from physical capacity. It comes from an indomitable will.", "A year from now you may wish you had started today.", "It’s going to be a journey. It’s not a sprint to get in shape.", "The difference between the impossible and the possible lies in a person’s determination.", "If you want something you’ve never had, you must be willing to do something you’ve never done.", "Motivation is what gets you started. Habit is what keeps you going.", "To give anything less than your best is to sacrifice the gift.", "Dead last finish is greater than did not finish, which trumps did not start.", "Fitness is like a relationship. You can’t cheat and expect it to work.", "The body achieves what the mind believes.", "The gym is not the social club for the fit. It’s a training ground for everyone.", "Take care of your body. It’s the only place you have to live.", "You are one workout away from a good mood.", "Go the extra mile. It’s never crowded.", "Once you see results, it becomes an addiction.", "The secret to getting ahead is getting started.", "Action is the foundational key to all success.", "Believe in yourself and all that you are. Know that there is something inside you that is greater than any obstacle.", "What seems impossible today will one day become your warm-up.", "No pain, no gain.", "Discipline is the bridge between goals and accomplishment.", "Sweat is magic. Cover yourself in it daily to grant your wishes.", "Your future is created by what you do today, not tomorrow.", "Push yourself because no one else is going to do it for you.", "The harder you work, the better you get.", "Fall in love with the process, and the results will come.", "When you feel like quitting, think about why you started.", "Excuses don’t burn calories.", "It’s not about having time. It’s about making time.", "Today I will do what others won’t, so tomorrow I can do what others can’t.", "The only person you are destined to become is the person you decide to be.", "Sore today, strong tomorrow.", "A little progress each day adds up to big results.", "The best project you’ll ever work on is you.", "I may not be there yet, but I’m closer than I was yesterday.", "Get comfortable with being uncomfortable.", "Don’t limit your challenges. Challenge your limits.", "Train insane or remain the same.", "Fitness is not about being better than someone else. It’s about being better than you used to be.", "Work hard in silence. Let success be your noise.", "The Iron never lies to you. You can walk outside and listen to all kinds of talk, get told that you’re a god or a total bastard. The Iron will always kick you the real deal.", "The real workout starts when you want to stop.", "Discipline is choosing between what you want now and what you want most.", "Of course it’s heavy, that’s why they call it weight.", "You can’t spell legendary without leg day.", "Your body is a reflection of your lifestyle.", "Create healthy habits, not restrictions.", "Respect your body. It’s the only one you get.", "Be stronger than your strongest excuse.", "Don’t wish for a good body, work for it.", "Obsessed is a word the lazy use to describe the dedicated.", "The only workout you’ll regret is the one you didn’t do.", "Your body hears everything your mind says. Stay positive.", "Train like a beast, look like a beauty.", "Suffer the pain of discipline or suffer the pain of regret.", "It’s not a diet. It’s a lifestyle change.", "The pain of today is the victory of tomorrow.", "Excuses are for people who don’t want it bad enough.", "Stop waiting for Monday. Start now.", "You don't find willpower, you create it.", "The body is the best work of art.", "Success is the sum of small efforts, repeated day in and day out.", "Make your body the sexiest outfit you own.", "Hustle for that muscle.", "The more you sweat in training, the less you bleed in battle.", "A healthy lifestyle is something we refine over time, not overnight.", "Look in the mirror. That’s your competition.", "It comes down to one simple thing: how bad do you want it?", "Pain is temporary. Quitting lasts forever.", "Get fit in the gym; lose weight in the kitchen.", "Champions are made in the hours no one is watching." ];
    const defaultExerciseData = {
        sunday: [ { name: 'Rest Day', details: 'Enjoy your recovery!', icon: '😴' }, { name: 'Light Stretching', details: 'Hold each stretch for 30s', icon: '🧘' }, ],
        monday: [ { name: 'Bench Press', details: '4 sets x 8-10 reps', icon: '🏋️‍♂️' }, { name: 'Incline Dumbbell Press', details: '3 sets x 12 reps', icon: '📈' }, { name: 'Push-Ups', details: '3 sets to failure', icon: '💪' }, { name: 'Dips', details: '3 sets to failure', icon: '🙌' }, ],
        tuesday: [ { name: 'Pull-Ups', details: '4 sets to failure', icon: '🧗' }, { name: 'Bent Over Rows', details: '4 sets x 10 reps', icon: '🏋️‍♀️' }, { name: 'Lat Pulldowns', details: '3 sets x 12-15 reps', icon: '⏬' }, ],
        wednesday: [ { name: 'Squats', details: '4 sets x 8-10 reps', icon: '🦵' }, { name: 'Leg Press', details: '3 sets x 15 reps', icon: '🔩' }, { name: 'Lunges', details: '3 sets x 12 reps per leg', icon: '🚶‍♂️' }, { name: 'Calf Raises', details: '5 sets x 20 reps', icon: '🩰' }, ],
        thursday: [ { name: 'Overhead Press', details: '4 sets x 10 reps', icon: '⬆️' }, { name: 'Lateral Raises', details: '4 sets x 15 reps', icon: '↔️' }, { name: 'Shrugs', details: '4 sets x 15 reps', icon: '🤷‍♂️'}, ],
        friday: [ { name: 'Bicep Curls', details: '3 sets x 12 reps', icon: '💪' }, { name: 'Tricep Pushdowns', details: '3 sets x 12 reps', icon: '🔗' }, { name: 'Hammer Curls', details: '3 sets x 15 reps', icon: '🔨' }, ],
        saturday: [ { name: 'Plank', details: '3 sets, 60s hold', icon: '🤸‍♀️' }, { name: "HIIT Sprints", details: "10 rounds: 30s sprint, 60s rest", icon: "🏃‍♂️"}, { name: 'Crunches', details: '3 sets x 20 reps', icon: '🍫' }, ]
    };

    let currentPlan;
    let currentlyEditingDay;

    const homePage = document.getElementById('home-page');
    const exercisePage = document.getElementById('exercise-page');
    const daySelector = document.getElementById('day-selector');
    const exerciseContainer = document.getElementById('exercise-container');
    const completionMessage = document.getElementById('completion-message');
    const quoteContainer = document.getElementById('quote-container');
    const backBtn = document.getElementById('back-btn');
    const selectedDayTitle = document.getElementById('selected-day-title');
    const editBtnWrapper = document.getElementById('edit-btn-wrapper');
    const editPlanBtn = document.getElementById('edit-plan-btn');
    const editModal = document.getElementById('edit-modal');
    const editModalTitle = document.getElementById('edit-modal-title');
    const editExerciseList = document.getElementById('edit-exercise-list');
    const addExerciseBtn = document.getElementById('add-exercise-btn');
    const cancelEditBtn = document.getElementById('cancel-edit-btn');
    const savePlanBtn = document.getElementById('save-plan-btn');
    const themeSwitcher = document.getElementById('theme-switcher');

    // --- THEME FUNCTIONS ---
    function applyTheme(theme) {
        document.documentElement.setAttribute('data-theme', theme);
        localStorage.setItem('exerciseAppTheme', theme);
    }

    function loadTheme() {
        const savedTheme = localStorage.getItem('exerciseAppTheme') || 'indigo';
        applyTheme(savedTheme);
    }

    // --- MAIN FUNCTIONS ---
    function loadPlan() {
        const savedPlan = localStorage.getItem('userExercisePlan');
        if (savedPlan) { currentPlan = JSON.parse(savedPlan); } 
        else { currentPlan = defaultExerciseData; saveCurrentPlan(); }
    }

    function saveCurrentPlan() {
        localStorage.setItem('userExercisePlan', JSON.stringify(currentPlan));
    }

    function displayRandomQuote() {
        const randomIndex = Math.floor(Math.random() * quotes.length);
        quoteContainer.innerHTML = `<blockquote class="text-lg italic" style="color: var(--color-text-secondary);">“${quotes[randomIndex]}”</blockquote>`;
    }

    function displayExercises(day) {
        currentlyEditingDay = day;
        exerciseContainer.innerHTML = '';
        completionMessage.classList.add('hidden');
        const exercises = currentPlan[day] || [];
        selectedDayTitle.textContent = `${day.charAt(0).toUpperCase() + day.slice(1)}'s Plan`;
        editBtnWrapper.classList.toggle('hidden', day === 'sunday');

        if (exercises.length === 0) {
            exerciseContainer.innerHTML = `<div class="text-center p-6 bg-white rounded-lg shadow-md"><p style="color: var(--color-text-secondary);">No exercises planned. Add some via 'Edit Plan'!</p></div>`;
            return;
        }

        exercises.forEach((exercise, index) => {
            const isRestDay = day === 'sunday';
            const icon = exercise.icon || '💪';
            const detailsText = exercise.details || (isRestDay ? 'Enjoy your recovery!' : 'No details provided');
            const buttonHtml = isRestDay ? `<div class="w-24"></div>` : `<button class="done-btn bg-gradient-to-r from-indigo-500 to-purple-500 text-white font-bold py-2 px-4 rounded-full transition-all duration-300 hover:scale-105">Done</button>`;
            
            const exerciseCard = `
                <div class="exercise-card bg-white p-4 rounded-xl shadow-md flex items-center gap-4" style="animation-delay: ${index * 100}ms; opacity: 0;">
                    <div class="w-20 h-20 md:w-24 md:h-24 rounded-lg bg-slate-200 flex items-center justify-center text-4xl md:text-5xl">${icon}</div>
                    <div class="flex-1">
                        <h3 class="font-semibold text-lg">${exercise.name}</h3>
                        <p class="text-sm" style="color: var(--color-text-secondary);">${detailsText}</p>
                    </div>
                    ${buttonHtml}
                </div>
            `;
            exerciseContainer.innerHTML += exerciseCard;
        });
    }
    
    function checkAllCompleted() {
        const doneButtons = exerciseContainer.querySelectorAll('.done-btn');
        if (doneButtons.length === 0) return;
        if ([...doneButtons].every(button => button.disabled)) {
            completionMessage.classList.remove('hidden');
            completionMessage.scrollIntoView({ behavior: 'smooth' });
        }
    }

    function openEditModal(day) {
        editModalTitle.textContent = `Edit ${day.charAt(0).toUpperCase() + day.slice(1)}'s Plan`;
        editExerciseList.innerHTML = '';
        const exercises = currentPlan[day] || [];
        exercises.forEach(exercise => {
            const fullExercise = { name: exercise.name || '', details: exercise.details || '', icon: exercise.icon || '' };
            addEditableExerciseRow(fullExercise);
        });
        editModal.classList.remove('hidden');
    }

    function addEditableExerciseRow(exercise = { name: '', details: '', icon: '' }) {
        const row = document.createElement('div');
        row.className = 'p-3 bg-slate-200/50 rounded-lg flex flex-col gap-2';
        row.innerHTML = `
            <div class="flex items-center gap-2">
                <input type="text" data-field="name" value="${exercise.name}" class="flex-grow w-full p-2 border border-slate-300 rounded-md focus:ring-2 focus:ring-indigo-500" placeholder="Exercise Name">
                <button class="delete-exercise-btn text-red-500 hover:text-red-700 p-2 rounded-full transition"><svg xmlns="http://www.w3.org/2000/svg" class="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" /></svg></button>
            </div>
            <input type="text" data-field="details" value="${exercise.details}" class="w-full p-2 border border-slate-300 rounded-md" placeholder="Details (e.g., 3 sets x 12 reps)">
            <input type="text" data-field="icon" value="${exercise.icon}" class="w-full p-2 border border-slate-300 rounded-md" placeholder="Icon (e.g., 💪)">
        `;
        editExerciseList.appendChild(row);
    }

    // --- EVENT LISTENERS ---
    daySelector.addEventListener('click', (e) => {
        const targetButton = e.target.closest('button[data-day]');
        if (targetButton) {
            displayExercises(targetButton.dataset.day);
            homePage.classList.add('hidden');
            exercisePage.classList.remove('hidden');
            window.scrollTo(0, 0);
        }
    });

    backBtn.addEventListener('click', () => {
        exercisePage.classList.add('hidden');
        homePage.classList.remove('hidden');
        window.scrollTo(0, 0);
    });

    exerciseContainer.addEventListener('click', (e) => {
        if (e.target.matches('.done-btn')) {
            const button = e.target;
            button.textContent = 'Completed ✔';
            button.disabled = true;
            button.classList.remove('bg-gradient-to-r', 'from-indigo-500', 'to-purple-500');
            button.classList.add('bg-green-500', 'cursor-not-allowed');
            button.closest('.exercise-card').classList.add('opacity-50');
            checkAllCompleted();
        }
    });

    editPlanBtn.addEventListener('click', () => openEditModal(currentlyEditingDay));
    cancelEditBtn.addEventListener('click', () => editModal.classList.add('hidden'));
    addExerciseBtn.addEventListener('click', () => addEditableExerciseRow());
    
    editExerciseList.addEventListener('click', (e) => {
        if (e.target.closest('.delete-exercise-btn')) {
            e.target.closest('.p-3').remove();
        }
    });

    savePlanBtn.addEventListener('click', () => {
        const newExercises = [];
        editExerciseList.querySelectorAll('.p-3').forEach(row => {
            const nameInput = row.querySelector('input[data-field="name"]');
            if (nameInput && nameInput.value.trim() !== '') {
                newExercises.push({
                    name: nameInput.value.trim(),
                    details: row.querySelector('input[data-field="details"]').value.trim(),
                    icon: row.querySelector('input[data-field="icon"]').value.trim()
                });
            }
        });
        currentPlan[currentlyEditingDay] = newExercises;
        saveCurrentPlan();
        editModal.classList.add('hidden');
        displayExercises(currentlyEditingDay);
    });

    themeSwitcher.addEventListener('click', (e) => {
        const themeButton = e.target.closest('button[data-theme]');
        if (themeButton) {
            applyTheme(themeButton.dataset.theme);
        }
    });

    // --- INITIALIZATION ---
    function initializeApp() {
        loadTheme();
        loadPlan();
        displayRandomQuote();
    }

    initializeApp();
});