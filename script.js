function setMood(mood) {

    var message = document.getElementById("message");

    if (mood === "happy") {
        document.body.style.backgroundColor = "orange";
        message.innerText = "You are feeling Happy 😊";
    }

    else if (mood === "sad") {
        document.body.style.backgroundColor = "lightblue";
        message.innerText = "You are feeling Sad 😢";
    }

    else if (mood === "angry") {
        document.body.style.backgroundColor = "red";
        message.innerText = "You are feeling Angry 😡";
    }

    else if (mood === "calm") {
        document.body.style.backgroundColor = "lightgreen";
        message.innerText = "You are feeling Calm 😌";
    }
}