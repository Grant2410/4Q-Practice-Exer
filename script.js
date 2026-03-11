// This tells the computer where to put the results
var output = document.getElementById("result");

// 1. School Event Entry Check
function task1() {
    let answer = prompt("Are you wearing your school ID? (yes/no)").toLowerCase();
    if (answer === "yes") {
        output.innerHTML = "Welcome to the event!";
    } else {
        output.innerHTML = "Please show your ID.";
    }
}

// 2. Jeepney Fare Discount
function task2() {
    let student = prompt("Are you a student? (yes/no)").toLowerCase();
    let senior = prompt("Are you a senior citizen? (yes/no)").toLowerCase();
    if (student === "yes" || senior === "yes") {
        output.innerHTML = "You get a discounted fare.";
    } else {
        output.innerHTML = "You will pay the regular fare.";
    }
}

// 3. Quiz Grade Evaluator
function task3() {
    let score = Number(prompt("Enter score (0-100):"));
    if (score < 0 || score > 100) {
        output.innerHTML = "Invalid score";
    } else if (score >= 90) {
        output.innerHTML = "Excellent";
    } else if (score >= 75) {
        output.innerHTML = "Good job";
    } else if (score >= 60) {
        output.innerHTML = "You passed";
    } else {
        output.innerHTML = "You need to review";
    }
}

// 4. Data Promo Selector
function task4() {
    let choice = prompt("Choose A, B, or C:").toUpperCase();
    switch(choice) {
        case "A": output.innerHTML = "1GB for 1 day"; break;
        case "B": output.innerHTML = "5GB for 7 days"; break;
        case "C": output.innerHTML = "10GB for 30 days"; break;
        default: output.innerHTML = "Invalid choice.";
    }
}

// 5. Vowel Counter
function task5() {
    let name = prompt("Enter full name:").toLowerCase();
    let count = 0;
    for (let i = 0; i < name.length; i++) {
        if ("aeiou".includes(name[i])) {
            count++;
        }
    }
    output.innerHTML = "Your name contains " + count + " vowels.";
}

// 6. Username Validator
function task6() {
    let user = prompt("Enter username:");
    let hasSpace = false;
    for (let i = 0; i < user.length; i++) {
        if (user[i] === " ") { hasSpace = true; }
    }
    if (user.length < 6) {
        output.innerHTML = "Username must be at least 6 characters.";
    } else if (hasSpace) {
        output.innerHTML = "Username must not contain spaces.";
    } else {
        output.innerHTML = "Valid username.";
    }
}

// 7. Secure Login System
function task7() {
    let attempts = 0;
    let success = false;
    while (attempts < 3) {
        let pass = prompt("Enter password:");
        if (pass === "Grade9JS") {
            output.innerHTML = "Login successful.";
            success = true;
            break;
        } else {
            attempts++;
            alert("Incorrect! Attempts used: " + attempts);
        }
    }
    if (!success) { output.innerHTML = "Account locked."; }
}