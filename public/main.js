/**
 * main.js
 * 10/15/2025
 * Ayra Babar
 * SFSU ID: 922584530
 * GitHub URL: https://github.com/ayra-babar
 */

var myGamePiece;
let titleText = "woodstock's leaf sorter";
let titleIndex = 0;
let currentLevel = 0;
let inMenu = true;
let activeWoodstock = null;
let activeLeaves = [];

/**
 * initializes and starts the main game interface
 * 
 * - sets up the game canvas and background audio
 * - creates and displays level selection buttons
 * - initializes the main character (Woodstock) animation on the main menu page
 * - begins the title typing animation that loops every 8 seconds
 *
 * @returns {void} this function does not return anything
 */
function startGame() {
    myGameArea.start();
    setUpAudio("assets/great-pumpkin-waltz.mp3");

    // create a div container to hold level buttons
    const buttonsWrap = document.createElement("div");
    buttonsWrap.className = "buttons-wrap";
    myGameArea.container.appendChild(buttonsWrap);
    myGameArea.buttonsWrapper = buttonsWrap;

    // create a div container to hold the 'click to enable audio' button on the main menu page
    const audioButton = document.createElement("div");
    audioButton.id = "enable-audio-button";
    myGameArea.container.appendChild(audioButton);
    myGameArea.audioWrapper = audioButton; 

    // create level buttons for game navigation & audio button
    createButton("one", 1);
    createButton("two", 2);
    createButton("three", 3);
    createButton("click to enable audio", 0);

    // create and add the woodstock game piece component to the main menu page
    const img = new Image();
    img.src = "assets/flying-woodstock.png";
    myGamePiece = new component(img, 640, 73);

    // animates the game title by typing each character one at a time in a loop
    function typeTitle() {
        titleIndex = 0;
        const typingInterval = setInterval(() => {
            if (titleIndex < titleText.length) {
                titleIndex++;
            } else {
                clearInterval(typingInterval);  // once titleIndex == titleText.length, start over
            }
        }, 90);
    }

    typeTitle();    // upon loading, the first time it types happens immediately
    setInterval(typeTitle, 8000);   // repeat title typing every 8 seconds
}      

var myGameArea = {
    canvas : document.createElement("canvas"),

    /**
     * initializes and starts the game canvas
     * 
     * - creates the canvas and container elements that holds the canvas
     * - sets canvas size, border, and display style
     * - appends the canvas to the container which is then appended to the body of the html page
     * - starts continuously updating the game area every 20 milliseconds
     *
     * @returns {void}
     */
    start : function() {
        this.canvas.width = 640;
        this.canvas.height = 640;
        this.container = document.createElement("div");
        this.container.id = "game-container";
        this.canvas.style = "display: block; border: 2px solid brown";
        
        this.container.appendChild(this.canvas);
        document.body.appendChild(this.container);
        this.context = this.canvas.getContext("2d");
        this.interval = setInterval(updateGameArea, 20);
    },

    /**
     * clears the canvas area to prepare for redrawing the next frame
     *
     * @returns {void}
     */
    clear : function() {
        this.context.clearRect(0, 0, this.canvas.width, this.canvas.height);
    }
}

/**
 * represents a moving visual component (like Woodstock) on the canvas
 * 
 * - initializes its position and wave-like movement properties
 * - handles redrawing of the image on the canvas each frame
 * - resets position when it moves off-screen to create a looping effect
 *
 * @param {HTMLImageElement} img - the image to draw on the canvas
 * @param {number} x - the starting x-coordinate of the component
 * @param {number} y - the starting y-coordinate of the component
 * @returns {void}
 */
function component(img, x, y) {
    this.x = x;
    this.y = y;
    this.amplitude = 10;
    this.frequency = 0.07;
    this.baseY = y;
    this.angle = 0;

    this.update = function(){
        ctx = myGameArea.context;
        img.onload = () => {
            ctx.drawImage(img, this.x, this.y);
        }

        // if component goes off screen, have it start from original x position, creating looping effect
        if(this.x == -205) {
            this.x = 640;
        } else {
            ctx.drawImage(img, this.x, this.y);
        }
    }
}

/**
 * creates and adds a button to the game interface
 * 
 * - if `level` is 0, creates an "click to enable audio" button that unmutes and plays the background music
 * - otherwise, creates a level selection button that starts the specified level when clicked
 * - appends the button to the correct container in the game area
 *
 * @param {string} phrase - the text label to display on the button
 * @param {number} level - the level number associated with the button (0 for audio button)
 * @returns {void}
 */
function createButton(phrase, level) {
    const newButton = document.createElement("button");
    
    // creates the audio button and removes itself once clicked on by the user
    if(level === 0 ) {
        newButton.textContent = phrase;
        newButton.id = "enable-audio";
        const audio = myGameArea.audio;
        newButton.addEventListener("click", function() {
            audio.muted = false;
            audio.play();
            newButton.remove();
        }, {once: true});

        myGameArea.audioWrapper.appendChild(newButton);
        return;
    }

    newButton.className = "level-buttons";
    newButton.textContent = "level " + phrase;

    newButton.addEventListener("click", function() {
        setLevel(level);
    });

    myGameArea.buttonsWrapper.appendChild(newButton);
}

/**
 * sets up and attaches background audio for the game
 * 
 * - creates an audio element with the provided source file
 * - mutes it by default until the player enables sound
 * - enables autoplay and looping for continuous background music
 * - appends the audio element to the game container and stores a reference in `myGameArea`
 *
 * @param {string} source - the file path of the audio track to load
 * @returns {void}
 */
function setUpAudio(source) {
    const audio = document.createElement("audio");
    audio.id = "canvas-audio";
    audio.src = source;
    audio.muted = true;
    audio.autoplay = true;
    audio.loop = true;  
    myGameArea.container.append(audio);
    myGameArea.audio = audio;
}

/**
 * continuously updates and redraws the game canvas every frame
 * 
 * - if the player is on the main menu: animates Woodstock and displays the title text
 * - if the game is active (on a level): updates Woodstock’s position and redraws all active leaves
 * - also checks for leaf collisions and removes collected or fallen leaves
 *
 * @returns {void}
 */
function updateGameArea() {
    
    // if the page being displayed is the main menu
    if(inMenu) {
        myGameArea.clear();
        myGamePiece.x -= 1; 
        myGamePiece.angle += myGamePiece.frequency;
        myGamePiece.y = myGamePiece.baseY + Math.sin(myGamePiece.angle) * myGamePiece.amplitude;
        myGamePiece.update();

        const ctx = myGameArea.context;
        ctx.font = "36px Groundnut";
        ctx.fillStyle = "black";
        ctx.fillText(titleText.substring(0, titleIndex), 43, 60);
    } 
    else if(activeWoodstock) {
        myGameArea.clear();
        activeWoodstock.updatePosition();

        // only keep the leaves that are not yet collected and are still in the canvas frame
        activeLeaves = activeLeaves.filter(leaf => !leaf.collected && leaf.y < myGameArea.canvas.height);
        
        // go through each individual active leaf, update position, and check if woodstock comes into contact with any
        for(let i = 0; i < activeLeaves.length; i++) {
            const leaf = activeLeaves[i];
            if(leaf.active && !leaf.collected) {
                leaf.update();
                leaf.checkCollision();
            }
        }

        for(const bucket of myGameArea.buckets) {
            bucket.draw();
            if(activeWoodstock.attachedLeaf) {
                bucket.collection(activeWoodstock.attachedLeaf);
            }
        }
    }
}


/**
 * switches from the main menu to the selected game level
 * 
 * - updates the current level number
 * - exits the main menu state and clears its elements
 * - sets a new background for the level screen
 * - displays the game rules before the level starts
 *
 * @param {number} level - the level number selected by the player (1, 2, or 3)
 * @returns {void}
 */
function setLevel(level) {
    currentLevel = level;
    inMenu = false;
    clearMainMenu();
    setNewBackground("assets/level-background.jpg");
    showRules();
}

/**
 * clears all main menu elements from the screen and resets key values
 * 
 * - removes level buttons and audio button elements
 * - clears the game canvas and resets the title typing index
 * - resets the main menu animation piece’s position off-screen
 *
 * @returns {void}
 */
function clearMainMenu(){
    myGameArea.buttonsWrapper.remove();
    if(myGameArea.audioWrapper) myGameArea.audioWrapper.remove();
    myGameArea.clear();
    titleIndex = 0;

    if(myGamePiece) {
        myGamePiece.x = 640;
        myGamePiece.y = -70;
    }
}

/**
 * sets a new background image for the game canvas
 * 
 * - changes the current canvas background to the given image file path
 * - used when transitioning between levels or game screens
 *
 * @param {string} img - the file path of the background image
 * @returns {void}
 */
function setNewBackground(img) {
    myGameArea.canvas.style.backgroundImage = `url(${img})`; 
}

/**
 * displays the game rules and instructions before a level begins
 * 
 * - creates and appends a styled rules box with gameplay details
 * - explains objectives, point system, and controls to the player
 * - starts a short countdown before the level begins
 *
 * @returns {void}
 */
function showRules() {
    const rules = document.createElement("span");
    rules.className = "rule-set";
    rules.innerHTML = `
        <h2>game rules & logistics</h2>
        <p>- sort the orange and yellow leaves before the timer runs out</p>
        <p>- sorting correctly gives you 100 points while sorting incorrectly costs you 50 points</p>
        <p>- avoid collecting brown leaves or you lose 100 points</p>
        <p>- use all four arrow buttons to move woodstock around the screen</p>
        <p>- to collect a leaf, hover as close as you can over it</p>
    `
    myGameArea.container.appendChild(rules);
    myGameArea.rulesBox = rules;
    showCountdown(1500);
}


/**
 * starts the selected game level after the rules screen disappears
 * 
 * - removes the rules box from the screen
 * - loads and runs the correct level function (level1, level2, or level3)
 *   based on the value of `currentLevel`.
 *
 * @returns {void}
 */
function startLevel() {
    myGameArea.rulesBox.remove();

    if(currentLevel === 1) {
        level1();
    } else if (currentLevel === 2) {
        level2();
    } else if (currentLevel === 3) {
        level3();
    }
}

/**
 * changes the background music between menu and level screens
 * 
 * - pauses the current audio track
 * - updates the audio source to the new file
 * - ensures playback starts once the file is ready
 *
 * @param {string} source - file path of the new audio track
 * @returns {void}
 */
function changeAudio(source) {
    const audio = myGameArea.audio;
    audio.pause();
    audio.src = source;
    audio.muted = false;

    if(audio.readyState >= 3 ) {
        audio.play();
    } else {
        audio.addEventListener("canplay", () => {audio.play()}, {once: true});
    }
}

/**
 * displays and updates a countdown timer on the game screen
 * 
 * - shows a timer that counts down before a level starts or ends
 * - if used for rules page, calls `startLevel()` when it reaches zero
 * - if used during gameplay, calls `resultPage()` when time runs out
 *
 * @param {number} time - countdown duration in milliseconds
 * @returns {void}
 */
function showCountdown(time) {
    let timeInterval = time;
    let timeLeft = time/100;
    const counter = document.createElement("div");
    counter.id = "countdown";
    if(timeInterval === 1500) {
        counter.textContent = `level starting in ${timeLeft}`;
    } else {
        counter.textContent = `time left: ${timeLeft}`;
    }

    myGameArea.container.appendChild(counter);

    const interval = setInterval(() => {
        timeLeft--;
        if(timeInterval === 1500) { 
            counter.textContent = `level starting in ${timeLeft}`;
        } else {
            counter.textContent = `time left: ${timeLeft}`;
        }
        
        if(timeLeft <= 0) {
            clearInterval(interval);
            counter.remove();
            if(timeInterval === 1500) {
                startLevel();
            } else {
                resultPage(activeWoodstock.points);
            }
        }
    }, time);
}


/**
 * represents the player character, Woodstock
 * 
 * - handles movement, screen boundaries, and attached leaf tracking
 * - responds to keyboard input for directional controls
 * - updates position and draws the character on the canvas
 */
class woodstock {

    // sets initial coordinates & image & default states
    ctx = myGameArea.context;
    constructor(imgPath) {
        this.x = 150;
        this.y = 200;
        this.dx = 0;
        this.dy = 0;
        this.offsetX = 100;
        this.offsetY = 120;
        this.points = 0;
        this.attachedLeaf = null;

        // get the raw file & make an image object
        this.img = new Image();
        this.img.src = imgPath;

        // set canvas lower boundaries
        this.minX = 10;
        this.minY = 77;
        
        // load the image onto screen
        this.img.onload = () => { 

            // set canvas upper boundaries
            this.maxX = myGameArea.canvas.width - this.offsetX;
            this.maxY = myGameArea.canvas.height - this.offsetY;

            ctx.drawImage(this.img, this.x, this.y);
            this.width = this.img.width;
            this.height = this.img.height;
        }
    }

    updatePosition(){
        this.x += this.dx;
        this.y += this.dy;

        if(this.x < this.minX) {
            this.x = this.minX;
        } else if(this.x > this.maxX) {
            this.x = this.maxX;
        } else if(this.y > this.maxY) {
            this.y = this.maxY;
        } else if(this.y < this.minY) {
            this.y = this.minY;
        }

        // if there is a leaf attached to Woodstock character, have it move with him
        if(this.attachedLeaf) {
            const leaf = this.attachedLeaf;
            leaf.x = this.x + 30;
            leaf.y = this.y + 30;
        }

        this.ctx.drawImage(this.img, this.x, this.y);
    }
       
    // allows for Woodstock movement
    handleKeyPress(event) {
        switch(event.key) {
            case "ArrowUp":
                this.dy = -5;
                break;
            case "ArrowDown":
                this.dy = +5;
                break;
            case "ArrowLeft":
                this.dx = -5;
                break;
            case "ArrowRight":
                this.dx = +5;
                break;
        }
    }

    handleKeyRelease(event) {
        this.dy = 0;
        this.dx = 0;
    }

    activateControls() {
        document.addEventListener("keydown", (event) => this.handleKeyPress(event));
        document.addEventListener("keyup", (event) => this.handleKeyRelease(event));
    }
}

/**
 * represents a falling leaf in the game
 * 
 * - can be orange, yellow, or brown
 * - handles its own movement, drawing, and collision detection
 * - interacts with the Woodstock object to update points
 *
 * @param {string} type - the color/type of the leaf
 */
class Leaf {
    constructor(type) {
        this.type = type;
        this.x = Math.random() * (myGameArea.canvas.width - 30);
        this.y = -55;
        this.active = false;
        this.speed = 1;
        this.collected = false;

        this.img = new Image();
        if(type === "orange") this.img.src = "assets/orange-leaf.png";
        else if(type === "yellow") this.img.src = "assets/yellow-leaf.png";
        else this.img.src = "assets/brown-leaf.png";
    }
   
    update() {
        const ctx = myGameArea.context;
        this.y += this.speed;
        ctx.drawImage(this.img, this.x, this.y);
        this.width = this.img.width;
        this.height = this.img.height;
    }

    checkCollision() {
        if(activeWoodstock.x < this.x + this.width && activeWoodstock.x + activeWoodstock.width > this.x) {
            if(activeWoodstock.y < this.y + this.height && activeWoodstock.y + activeWoodstock.height > this.y) {
                if (!this.collected && !activeWoodstock.attachedLeaf) {
                    if (this.type === "brown") {
                        activeWoodstock.points -= 100;
                        this.collected = true;
                    } 
                    else if (this.type === "orange" || this.type === "yellow") {
                        activeWoodstock.points += 50;
                        activeWoodstock.attachedLeaf = this;
                    }
                    document.getElementById("point-box").textContent = `points: ${activeWoodstock.points}`;
                }
            }
        }
    }
}

/**
 * creates and adds multiple leaves of a specific type to the activeLeaves array
 * 
 * - randomly generates positions for each new leaf
 * - uses the Fisher–Yates algorithm to shuffle leaf order
 *   so they appear at different times
 *
 * @param {string} type - leaf type ('orange', 'yellow', or 'brown')
 * @param {number} count - number of leaves to generate
 * @returns {Leaf[]} updated list of active leaves
 */
function addLeaves(type, count) {

    for(let i = 0; i < count; i++) {
        const leaf = new Leaf(type);
        activeLeaves.push(leaf);
    }

    for(let j = activeLeaves.length - 1; j > 0; j--) {
        const k = Math.floor(Math.random() * (j + 1));
        [activeLeaves[j], activeLeaves[k]] = [activeLeaves[k], activeLeaves[j]];
    }

    return activeLeaves;
}  

/**
 * gradually activates leaves to start falling at varying intervals
 * 
 * - uses recursive timeouts to release one leaf at a time
 * - each leaf becomes active after a randomized delay
 *   based on the current level difficulty
 *
 * @param {Leaf[]} activeLeaves - array of leaf objects currently in the game
 * @returns {void}
 */
function dropLeaves(activeLeaves) {
    let index = 0;
    function oneLeaf() {
        if(index >= activeLeaves.length) return;
        const leaf = activeLeaves[index];
        leaf.active = true;
        index++;

        let delay;
        if (currentLevel === 1) delay = Math.random() * 1000 + 4000;
        else if (currentLevel === 2) delay = Math.random() * 1500 + 1500;
        else delay = Math.random() * 1500 + 1500;
        setTimeout(oneLeaf, delay);
    }
    oneLeaf();
}

/**
 * represents a sorting bucket for collecting leaves
 * 
 * - each bucket has a color/type ("orange" or "yellow")
 * - displays at a fixed position at the bottom of the screen
 * - detects when a leaf is dropped into it & determine if it's the correct type
 */
class bucket {
    constructor(type, x, y) {
        this.type = type;
        this.x = x;
        this.y = y;

        this.img = new Image();
        if(type === "orange") this.img.src = "assets/orange-bucket.png";
        else if(type === "yellow") this.img.src = "assets/yellow-bucket.png";
    }

    draw() {
        const ctx = myGameArea.context;
        ctx.drawImage(this.img, this.x, this.y);
        this.width = this.img.width;
        this.height = this.img.height;
    }

    collection(leaf) {
        if(leaf.x < this.x + this.width && leaf.x + leaf.width > this.x) {
            if(leaf.y < this.y + this.height && leaf.y + leaf.height > this.y) {
                
                if (this.type === leaf.type) {
                    activeWoodstock.points += 50;
                } else {
                    activeWoodstock.points -= 50;
                }
                document.getElementById("point-box").textContent = `points: ${activeWoodstock.points}`;
                leaf.collected = true;
                activeWoodstock.attachedLeaf = null;
            } 
        }
    }
}

/**
 * creates the buckets used in all 3 levels
 * 
 * @returns {void}
 */
function createBuckets() {
    const orangeBucket = new bucket("orange", 100, 475);
    const yellowBucket = new bucket("yellow", 350, 475);
    myGameArea.buckets = [orangeBucket, yellowBucket];
}

/**
 * initializes and starts level 1
 * 
 * - sets up background music, countdown, controls, and point tracking
 * - generates orange, yellow, and brown leaves for gameplay
 * - creates the buckets for yellow and orange leaves for sorting
 *
 * @returns {void}
 */
function level1(){
    changeAudio("assets/theme-song.mp3");
    showCountdown(3000);
    activeWoodstock = new woodstock("assets/flying-woodstock.png");
    activeWoodstock.activateControls();
    showPoints(activeWoodstock.points);
    addLeaves("orange", 2);
    addLeaves("yellow", 3);
    addLeaves("brown", 3);
    dropLeaves(activeLeaves);
    createBuckets();
}

/**
 * initializes and starts level 2
 * 
 * - similar to level 1 but with different leaf counts and timing
 *
 * @returns {void}
 */
function level2(){
    changeAudio("assets/theme-song.mp3");
    showCountdown(2500);
    activeWoodstock = new woodstock("assets/flying-woodstock.png");
    activeWoodstock.activateControls();
    showPoints(activeWoodstock.points);
    addLeaves("orange", 3);
    addLeaves("yellow", 2);
    addLeaves("brown", 5);
    dropLeaves(activeLeaves);
    createBuckets();
}

/**
 * initializes and starts level 3
 * 
 * - hardest level with more leaves and faster drop timing
 *
 * @returns {void}
 */
function level3(){
    changeAudio("assets/theme-song.mp3");
    showCountdown(2500);
    activeWoodstock = new woodstock("assets/flying-woodstock.png");
    activeWoodstock.activateControls();
    showPoints(activeWoodstock.points);
    addLeaves("orange", 4);
    addLeaves("yellow", 4);
    addLeaves("brown", 6);
    dropLeaves(activeLeaves);
    createBuckets();
}

/**
 * displays the current score on the game screen
 * 
 * - creates a floating score box showing the player's points
 * - updates dynamically as points change during play
 *
 * @param {number} points - the player's current score
 * @returns {void}
 */
function showPoints(points) {
    const pointBox = document.createElement("div");
    pointBox.id = "point-box";
    pointBox.textContent = `points: ${points}`;
    myGameArea.container.appendChild(pointBox);
}

/**
 * displays the results screen at the end of the game
 * 
 * - stops the main game loop and removes event listeners
 * - shows the final score with a themed ending image
 * - automatically redirects to the main menu after a delay
 *
 * @param {number} points - Player's total score at the end of the level.
 * @returns {void}
 */
function resultPage(points) {

    // clear level items/styling & show ending page
    clearInterval(myGameArea.interval);
    document.removeEventListener("keydown", activeWoodstock?.handleKeyPress);
    document.removeEventListener("keyup", activeWoodstock?.handleKeyRelease);
    document.getElementById("point-box").remove();
    myGameArea.clear();
    activeWoodstock = null;
    setNewBackground("assets/ending-page-background.jpg");

    // show the points & ending message
    const ending = document.createElement("span");
    ending.className = "ending-page";

    if(points >= 400) {
        ending.innerHTML = `
            <h2>nice work!</h2>
            <p><bold>total points: </bold> ${points}</p>
            <img src="assets/win.jpg" alt="snoopy from the peanuts">
        `
    } else {
        ending.innerHTML = `
            <h2>you block head!</h2>
            <p><bold>total points: </bold> ${points}</p>
            <img src="assets/lucy.jpg" alt="lucy van pelt">
        `
    }

    myGameArea.container.appendChild(ending);
    myGameArea.endingPage = ending;
    setTimeout(redirect, 5000);
}

/**
 * redirects the player back to the main menu screen
 * 
 * - removes the ending screen element
 * - reloads the main page (index.html) with all the defaults
 *
 * @returns {void}
 */
function redirect() {
    myGameArea.endingPage.remove();
    window.location.replace("index.html");
}
