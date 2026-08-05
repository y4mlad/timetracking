const buttons = document.querySelectorAll(".profile-bottom button");

const data = {
    daily: {
        work: [5, 7],
        play: [1, 2],
        study: [0, 1],
        exercise: [1, 1],
        social: [1, 3],
        selfcare: [0, 1]
    },

    weekly: {
        work: [32, 36],
        play: [10, 8],
        study: [4, 7],
        exercise: [4, 5],
        social: [5, 10],
        selfcare: [2, 2]
    },

    monthly: {
        work: [103, 128],
        play: [23, 29],
        study: [13, 19],
        exercise: [11, 18],
        social: [21, 23],
        selfcare: [7, 11]
    }
};

function updateCard(className, current, previous, label){

    const card = document.querySelector("." + className);

    card.querySelector("h1").textContent = current + "hrs";

    card.querySelector("p").textContent = label + " - " + previous + "hrs";

}

buttons.forEach(function(button){

    button.addEventListener("click", function(){

        buttons.forEach(function(btn){
            btn.classList.remove("active");
        });

        button.classList.add("active");

        const time = button.textContent.toLowerCase();

        let label = "";

        if(time === "daily"){
            label = "Yesterday";
        }
        else if(time === "weekly"){
            label = "Last Week";
        }
        else{
            label = "Last Month";
        }

        updateCard("work", data[time].work[0], data[time].work[1], label);
        updateCard("play", data[time].play[0], data[time].play[1], label);
        updateCard("study", data[time].study[0], data[time].study[1], label);
        updateCard("exercise", data[time].exercise[0], data[time].exercise[1], label);
        updateCard("social", data[time].social[0], data[time].social[1], label);
        updateCard("selfcare", data[time].selfcare[0], data[time].selfcare[1], label);

    });

});