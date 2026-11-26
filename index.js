const selectDay = document.querySelector("#day-select");
const showBtn = document.querySelector("#show-btn");
const dayTitle = document.querySelector("#day-title");
const dayTask = document. querySelector("#day-task");

showBtn.addEventListener("click", function() {
    const day = selectDay.value; 

    switch (day) {
        case "Monday":
            dayTitle.textContent = "Monday's Schedule";
            dayTask.textContent = "Study English grammar";
            break;
        case "Tuesday": 
            dayTitle.textContent = "Tuesday's Schedule";
            dayTask.textContent = "Practise collocations";
            break;
        case "Wednesday":
            dayTitle.textContent = "Wednesday's Schedule";
            dayTask.textContent = "Study articles";
            break;
        case "Thursday":
            dayTitle.textContent = "Thursday's Schedule";
            dayTask.textContent = "Practise phrasal verbs";
            break;
        case "Friday":
            dayTitle.textContent = "Friday's Schedule";
            dayTask.textContent = "Study prepositions";
            break;
        case "Saturday":
            dayTitle.textContent = "Saturday's Schedule";
            dayTask.textContent = "Work on a JavaScript project";
            break;
        case "Sunday":
            dayTitle.textContent = "Sunday's Schedule";
            dayTask.textContent = "Rest and relax";
            break;
        default :
            dayTitle.textContent = "No day selected";
            dayTask.textContent = "Please choose a day";
    }
});