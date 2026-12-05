/* get canvas and make a variable sayings its 2d*/
const canvas = document.getElementById("spriteCanvas");
const ctx = canvas.getContext('2d');
/* Create image for the sprite and set it equal to its image path */
const sprite = new Image();
sprite.src = "Sprite.png";

/* Creates variable for the total frames in image*/
const totalFrames = 6;
/* sets the current frame and frame count to 0 for later use*/
let currentFrame = 0;
let frameCount = 0;
/* positions it slightly offscreen to the left */
let positionX = canvas.width;
/* sets the y position so its at the bottom border of the canvas and speed to 4*/
const positionY = 20;
const speed = 4;

function animateSprite() {
    /* Creates variables for a frames width and height*/
    const frameWidth = sprite.width / 6;
    const frameHeight = sprite.height;
    /* clears the canvas then draws the sprite*/ 
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    ctx.drawImage(sprite, currentFrame * frameWidth, 0, frameWidth, frameHeight, positionX, positionY, frameWidth * 3, frameHeight * 2.5);
    /* adds positionX by 2.5 to make sprite move */
    positionX += 2.5;
    /* If sprite position goes past the right border reset its position to the left side*/
    if (positionX > canvas.width) {
        positionX = -frameWidth;
    }
    /* Increment frame count by one*/
    frameCount++;
    /* Checks if the remainder of framecount divided by speed is 0*/
    if (frameCount % speed === 0) {
        /* advances frames */
        currentFrame = (currentFrame + 1) % totalFrames;
    }
    /* requests an animation frame by frame */
    requestAnimationFrame(animateSprite);
}
/* calls function when sprite is loaded*/
sprite.onload = () => {
    animateSprite();
};

/* Makes a promise for a timeout*/
const sleep = (ms) => new Promise((resolve) => setTimeout(resolve, ms));
/* grab our typewriter id from span and set it to a variable */
const writerContainer = document.getElementById("typewriter");
/* Set textspeed to 65 and index to 0*/
let textSpeed = 65;
let index = 0;

const typewriterLoop = async () => {
    /* grabs the text from  writerContainer*/
    const text = writerContainer.innerText;
    /* make writerContainer have an empty string*/
    writerContainer.innerHTML = "";
    /* Loop that will never end*/
    while (true) {
        /* Loops through the entire writing stored in text*/
        for (let i = 0; i < text.length; i++){
            /* Prints the words at the speed set thats stored in text*/
            writerContainer.innerText = text.substring(0, i);
            await sleep(textSpeed);
        }
        //pauses for about 3.2 seconds before it starts removing the words
        await sleep(textSpeed * 50);

        /* Loops througn text in reverse*/
        for (let i = text.length; i > 0; i--) {
            /* Deletes the text at the set speed by using the text variable*/
            writerContainer.innerText = text.substring(0 , i-1);
            await sleep(textSpeed);
        }
        /* Waits for 3.2 seconds before restarting*/
        await sleep(textSpeed * 50);
    }
};
/* Calls the functions */
typewriterLoop(writerContainer);