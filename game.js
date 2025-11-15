var buttonColours = ["red", "blue", "green", "yellow"];
var gamePattern = [];
var userClickedPattern = [];
var level = 0;

function playSound(name) {
    let audio = new Audio("sounds/" + name + ".mp3");
    audio.play();
}

function animatePress(currentColour) {
    $("#"+currentColour).addClass("pressed");
    setTimeout(function(){
        $("#" + currentColour).removeClass("pressed");
    }, 100);
}

function nextSequence() {
    console.log("nextSequence called");
    $("#level-title").text("Level " + level);
    userClickedPattern = [];
    let randomNumber = Math.floor(Math.random()*4);
    let randomChosenColour = buttonColours[randomNumber];
    gamePattern.push(randomChosenColour);
    $("#" + randomChosenColour).fadeIn(100).fadeOut(100).fadeIn(100);
    playSound(randomChosenColour);
    level++;
}

function resetGame() {
    level = 0;
    gamePattern = [];
    userClickedPattern = [];
    playSound("wrong");
    $("#level-title").text("Game Over, Press Start to Restart");
    $("body").addClass("game-over");
    setTimeout(function(){
        $("body").removeClass("game-over");
    }, 200);
    $("#start-btn").show();
}

//deprecated
// $(".btn").click(function(){
//     userChosenColour = $(this).attr("id");
//     userClickedPattern.push(userChosenColour);
//     console.log(userClickedPattern);
// });

$(".btn").on("click", function(){
    console.log(level);
    let userChosenColour = $(this).attr("id");
    userClickedPattern.push(userChosenColour);
    //$("#"+userChosenColour).fadeIn(100).fadeOut(100).fadeIn(100);
    $("#"+userChosenColour).animate({opacity:0.5}, 100).animate({opacity:1}, 100);
    animatePress(userChosenColour);
    playSound(userChosenColour);
    checkAnswer(userClickedPattern.length - 1);
});

$("#start-btn").on("click", function(){
    $("#start-btn").hide();
    nextSequence();
})

function checkAnswer(currentLevel) {
    if(gamePattern[currentLevel] === userClickedPattern[currentLevel]){
        console.log("success");
        if(gamePattern.length === userClickedPattern.length){
            $("#level-title").addClass("victory-message");
            setTimeout(function(){
                nextSequence();
                $("#level-title").removeClass("victory-message");
            }, 1000);
            return;
        }
    }else{
        resetGame();
    }
}