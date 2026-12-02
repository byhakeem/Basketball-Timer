let home_score = document.getElementById("home-score");
let guest_score = document.getElementById("guest-score");
let home_team = document.getElementById("home-team");
let guest_team = document.getElementById("guest-team");

let home_score_value = 0;
let guest_score_value = 0;

home_score.textContent = home_score_value;
guest_score.textContent = guest_score_value;

function update_leader() {
    home_team.classList.remove("winning");
    guest_team.classList.remove("winning");
    if (home_score_value > guest_score_value) home_team.classList.add("winning");
    if (guest_score_value > home_score_value) guest_team.classList.add("winning");
}

function home_plus1() {
    home_score_value += 1;
    home_score.textContent = home_score_value;
    update_leader();
}

function home_plus2() {
    home_score_value += 2;
    home_score.textContent = home_score_value;
    update_leader();
}

function home_plus3() {
    home_score_value += 3;
    home_score.textContent = home_score_value;
    update_leader();
}

function guest_plus1() {
    guest_score_value += 1;
    guest_score.textContent = guest_score_value;
    update_leader();
}

function guest_plus2() {
    guest_score_value += 2;
    guest_score.textContent = guest_score_value;
    update_leader();
}

function guest_plus3() {
    guest_score_value += 3;
    guest_score.textContent = guest_score_value;
    update_leader();
}

function reset_score() {
    home_score_value = 0;
    guest_score_value = 0;
    home_score.textContent = 0;
    guest_score.textContent = 0;
    update_leader();
}