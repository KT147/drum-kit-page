function keyStrokes(key) {

    switch (key) {
        case "w":
          const tom2 = new Audio("sounds/tom-2.mp3");
          tom2.play();
          break;
  
        case "a":
          const tom1 = new Audio("sounds/tom-1.mp3");
          tom1.play();
          break;
  
        case "s":
          const tom3 = new Audio("sounds/tom-3.mp3");
          tom3.play();
          break;
  
        case "d":
          const tom4 = new Audio("sounds/tom-4.mp3");
          tom4.play();
          break;
  
        case "j":
          const snare = new Audio("sounds/snare.mp3");
          snare.play();
          break;
  
        case "k":
          const crash = new Audio("sounds/crash.mp3");
          crash.play();
          break;
  
        case "l":
          const kick = new Audio("sounds/kick-bass.mp3");
          kick.play();
          break;
  
        default: console.log(buttonInnerHTML)
      }
}

document.querySelectorAll(".drum").forEach(function (button) {
  button.addEventListener("click", function () {
    //  this.style.color = "white"
    const buttonInnerHTML = this.innerHTML;
    keyStrokes(buttonInnerHTML)
    buttonAnimation(buttonInnerHTML)
 
  });
});

document.addEventListener("keydown", function(event) {
    keyStrokes(event.key)
    buttonAnimation(event.key)
})

function buttonAnimation(currentKey) {

    const activeButton = document.querySelector("." + currentKey)

    activeButton.classList.add("pressed")
    
    setTimeout(() => {
      activeButton.classList.remove("pressed");
  }, 100);
}

