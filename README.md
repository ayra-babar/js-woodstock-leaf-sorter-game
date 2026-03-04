# Woodstock's Leaf Sorter 🍂

A browser-based JavaScript game where players control Woodstock from the Peanuts universe and sort falling leaves into the correct buckets before time runs out.

This project was developed as part of a web development assignment and demonstrates core JavaScript game mechanics including canvas rendering, object-oriented programming, collision detection, animation loops, and dynamic DOM manipulation.

---

## Live Demo

Play the game here:

https://ayra-babar.github.io/js-woodstock-leaf-sorter-game/

---

## Gameplay

The goal of the game is to collect falling leaves and sort them into the correct buckets.

### Rules

- Orange and yellow leaves should be sorted into their matching colored buckets.
- Sorting correctly awards **+100 points**
- Sorting incorrectly subtracts **-50 points**
- Brown leaves are harmful and deduct **-100 points**
- Players must sort leaves before the countdown timer expires.

---

## Controls

Use the arrow keys to move Woodstock:

| Key | Action |
|----|----|
| ↑ | Move up |
| ↓ | Move down |
| ← | Move left |
| → | Move right |

To collect a leaf, move Woodstock directly over it.

---

## Features

- HTML5 Canvas based game rendering
- Smooth animation loop using `setInterval`
- Object-oriented JavaScript game components
- Collision detection system
- Dynamic leaf spawning with randomized timing
- Multi-level difficulty system
- Score tracking
- Background music and sound control
- Game rules screen and countdown timer
- End-game results screen

---

## Game Architecture

The game is built using modular JavaScript components.

### Core Systems

**Game Engine**
- Canvas creation and rendering
- Frame update loop
- Screen clearing and redraw

**Player System**
- Woodstock character class
- Keyboard input controls
- Movement and boundary detection

**Leaf System**
- Randomized leaf spawning
- Multiple leaf types (orange, yellow, brown)
- Collision detection with player

**Bucket System**
- Sorting logic for collected leaves
- Score calculation

**Level System**
- Multiple levels with increasing difficulty
- Different spawn rates and leaf counts

---

## Technologies Used

- HTML5
- CSS3
- JavaScript
- HTML Canvas API

---

## Project Structure
woodstock-leaf-sorter-game
│
├── index.html
├── styles.css
├── main.js
│
└── assets
├── background images
├── leaf sprites
├── bucket sprites
├── audio files

---

## Learning Outcomes

This project demonstrates practical experience with:

- JavaScript game development fundamentals
- Object-oriented programming in JavaScript
- Event handling and keyboard input
- Animation loops and frame updates
- Collision detection algorithms
- DOM manipulation
- Canvas rendering
- Game state management

---

## Future Improvements

Potential improvements for the game include:

- Mobile touch controls
- Additional levels
- Power-ups and special items
- Improved animations
- High score tracking
- Sound effects for actions

---

## Author

**Ayra Babar**  
Computer Science Student  
San Francisco State University  

GitHub:  
https://github.com/ayra-babar