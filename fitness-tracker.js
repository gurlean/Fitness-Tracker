
/*
    Fitness Tracker
    CS111 Project 4

    This application allows users to:
    - Add workouts
    - View their workout history
    - Filter workouts by type
    - Delete workouts
    - Track workout statistics
*/

// Array containing workout objects
let workouts = [];

let nextWorkoutId = 1;


// --------------------------------------------------
// FUNCTION 1: Calculate workout statistics
// This function RETURNS an object containing totals.
// --------------------------------------------------

function calculateStats(workoutArray) {

    let totalMinutes = 0;
    let totalCalories = 0;

    // Loop through the workout array
    workoutArray.forEach(function(workout) {

        totalMinutes += workout.duration;
        totalCalories += workout.calories;

    });

    // Return the calculated information
    return {
        totalWorkouts: workoutArray.length,
        totalMinutes: totalMinutes,
        totalCalories: totalCalories
    };
}


// --------------------------------------------------
// FUNCTION 2: Add a workout
// This function does not return a value.
// --------------------------------------------------

function addWorkout(event) {

    // Prevent the form from refreshing the page
    event.preventDefault();

    // Get values from HTML inputs
    let type = document.getElementById("workout-type").value;
    let duration = Number(document.getElementById("duration").value);
    let caloriesInput = document.getElementById("calories").value;
    let calories = caloriesInput === "" ? 0 : Number(caloriesInput);
    let date = document.getElementById("workout-date").value;

    let message = document.getElementById("message");

    // Check that required information is valid
    if (type === "" || duration <= 0 || !Number.isFinite(duration) ||
        !Number.isFinite(calories) || calories < 0 || date === "") {

        message.textContent = "Please enter valid workout information.";
        message.style.color = "red";
        return;
    }

    // Create a workout object
    let newWorkout = {
        id: nextWorkoutId,
        type: type,
        duration: duration,
        calories: calories,
        date: date
    };

    nextWorkoutId++;

    // Add the object to the array
    workouts.push(newWorkout);

    // Update the page
    displayWorkouts(workouts);
    updateProgress();

    // Show confirmation
    message.textContent = "Workout added successfully!";
    message.style.color = "green";

    // Clear the form
    document.getElementById("workout-form").reset();

    // Restore today's date
    setDefaultDate();
}


// --------------------------------------------------
// FUNCTION 3: Display workouts
// Creates workout cards using DOM manipulation.
// --------------------------------------------------

function displayWorkouts(workoutArray) {

    let workoutList = document.getElementById("workout-list");

    // Remove previous workout cards
    workoutList.replaceChildren();

    // Check whether the array is empty
    if (workoutArray.length === 0) {

        let emptyMessage = document.createElement("p");

        emptyMessage.textContent = "No workouts found. Add a workout to get started!";

        workoutList.appendChild(emptyMessage);

        return;
    }

    // Loop through each workout
    workoutArray.forEach(function(workout) {

        // Create a new card
        let card = document.createElement("div");
        card.classList.add("workout-card");

        // Create workout title
        let title = document.createElement("h3");
        title.textContent = workout.type;

        // Create workout information
        let duration = document.createElement("p");
        duration.textContent = "Duration: " + workout.duration + " minutes";

        let calories = document.createElement("p");
        calories.textContent = "Calories burned: " + workout.calories;

        let date = document.createElement("p");
        date.textContent = "Date: " + workout.date;

        // Create delete button
        let deleteButton = document.createElement("button");

        deleteButton.textContent = "Delete Workout";
        deleteButton.classList.add("delete-button");

        // Add delete button event
        deleteButton.addEventListener("click", function() {

            deleteWorkout(workout.id);

        });

        // Add elements to the workout card
        card.appendChild(title);
        card.appendChild(duration);
        card.appendChild(calories);
        card.appendChild(date);
        card.appendChild(deleteButton);

        // Add card to the page
        workoutList.appendChild(card);

    });
}


// --------------------------------------------------
// FUNCTION 4: Delete a workout
// Removes a workout from the array.
// --------------------------------------------------

function deleteWorkout(workoutId) {

    // Keep all workouts except the selected one
    workouts = workouts.filter(function(workout) {

        return workout.id !== workoutId;

    });

    // Update the page
    displayWorkouts(getFilteredWorkouts());
    updateProgress();

    document.getElementById("message").textContent =
        "Workout deleted successfully!";

    document.getElementById("message").style.color = "green";
}


// --------------------------------------------------
// FUNCTION 5: Filter workouts
// Returns workouts matching the selected type.
// --------------------------------------------------

function getFilteredWorkouts() {

    let selectedType = document.getElementById("filter-type").value;

    // If All is selected, display every workout
    if (selectedType === "All") {

        return workouts;

    } else {

        // Return only workouts matching the selection
        return workouts.filter(function(workout) {

            return workout.type === selectedType;

        });

    }
}


// --------------------------------------------------
// FUNCTION 6: Update progress statistics
// --------------------------------------------------

function updateProgress() {

    // Calculate statistics using our return function
    let stats = calculateStats(workouts);

    // Update HTML elements
    document.getElementById("total-workouts").textContent =
        stats.totalWorkouts;

    document.getElementById("total-minutes").textContent =
        stats.totalMinutes;

    document.getElementById("total-calories").textContent =
        stats.totalCalories;

    // Update workout summary
    let summary = document.getElementById("progress-summary");

    summary.replaceChildren();

    if (workouts.length === 0) {

        let message = document.createElement("p");

        message.textContent =
            "Start logging workouts to see your progress!";

        summary.appendChild(message);

    } else {

        // Count how many workouts belong to each type
        let workoutCounts = {};

        workouts.forEach(function(workout) {

            if (workoutCounts[workout.type] === undefined) {

                workoutCounts[workout.type] = 1;

            } else {

                workoutCounts[workout.type]++;

            }

        });

        // Display each workout type and its count
        for (let type in workoutCounts) {

            let item = document.createElement("p");

            item.textContent =
                type + ": " + workoutCounts[type] + " workout(s)";

            summary.appendChild(item);

        }

    }
}


// --------------------------------------------------
// FUNCTION 7: Set today's date automatically
// --------------------------------------------------

function setDefaultDate() {

    let today = new Date();

    // Format date using local year, month, and day
    let year = today.getFullYear();

    let month = String(today.getMonth() + 1).padStart(2, "0");

    let day = String(today.getDate()).padStart(2, "0");

    let formattedDate = year + "-" + month + "-" + day;

    document.getElementById("workout-date").value = formattedDate;
}


// --------------------------------------------------
// EVENT LISTENERS
// Make the buttons, form, and dropdown interactive.
// --------------------------------------------------

// Listen for form submission
document.getElementById("workout-form").addEventListener(
    "submit",
    addWorkout
);


// Listen for changes to the workout filter
document.getElementById("filter-type").addEventListener(
    "change",
    function() {

        displayWorkouts(getFilteredWorkouts());

    }
);


// Listen for navigation tab clicks
let tabButtons = document.querySelectorAll(".tab-button");

tabButtons.forEach(function(button) {

    button.addEventListener("click", function() {

        let selectedTab = button.dataset.tab;

        // Hide all sections
        let sections = document.querySelectorAll(".tab-content");

        sections.forEach(function(section) {

            section.classList.add("hidden");

        });

        // Show the selected section
        document.getElementById(selectedTab).classList.remove("hidden");

        // Update active navigation button
        tabButtons.forEach(function(tab) {

            tab.classList.remove("active");

        });

        button.classList.add("active");

    });

});


// --------------------------------------------------
// INITIALIZE THE APPLICATION
// --------------------------------------------------

setDefaultDate();

displayWorkouts(workouts);

updateProgress();
