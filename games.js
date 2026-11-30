// The arcade's game list.
// The home page (index.html) builds one card for each entry below.
// To add a game: put its file in the games/ folder, then add one entry here.

const GAMES = [
  {
    title: "Beer Pong",
    file: "games/beer-pong.html",
    description: "Campus bar tournament! Aim your trajectory and power to sink ping pong balls into red cups.",
    controls: "Space to lock aim angle, Space again to set power"
  },
  {
    title: "Taco Catch",
    file: "games/taco-catch.html",
    description: "Tacos are falling off the truck. Catch them before they hit the ground.",
    controls: "Left and right arrows, or move the mouse"
  },
  {
    title: "Asteroids",
    file: "games/asteroids.html",
    description: "Fly your ship and blast the rocks before they hit you.",
    controls: "Arrows to steer and thrust, space to shoot"
  },
  {
    title: "Pitfall",
    file: "games/pitfall.html",
    description: "Run, jump and swing through the jungle.",
    controls: "Arrows to move, space to jump"
  },
  {
    title: "Block Craft",
    file: "games/minecraft.html",
    description: "Mine blocks, build structures, and explore your pixel world.",
    controls: "A/D to move, W/Space to jump, Left-click to mine, Right-click to place, 1-6 keys for blocks"
  },
  {
    title: "Snake",
    file: "games/snake.html",
    description: "Eat the tacos and grow. Don't hit the walls or your own tail.",
    controls: "Arrow keys or WASD to steer, space to start"
  },
  {
    title: "Saucer Storm",
    file: "games/saucer-storm.html",
    description: "A fleet of saucers is coming down. Shoot them before they land.",
    controls: "Left and right arrows to move, space to shoot"
  },
  {
    title: "Brick Breaker",
    file: "games/brick-breaker.html",
    description: "Bounce the ball off your paddle and clear every brick. Each level gets faster.",
    controls: "Left and right arrows or the mouse, space to launch"
  }
];