var player
var playerDirection
var counter = 0
var apple
var score = 0
var bodypositionx = []
var bodypositiony =[]

function setup() {
	createCanvas(600,600);
	player = new Sprite()
	player.w =25;
	player.h =25;
	player.color ="green";
	player.collider = 'static'
	apple = new Sprite()
	apple.w =25;
	apple.h =25;
	apple.color ="red";
	applegeneration()
	apple.collider = 'static'
}
function draw() {
	background("black");
			bodypositionx.push(player.x)
	bodypositiony.push(player.y)
	if (kb.presses("w")){
		//player.y -= 25
		playerDirection = "up"
	}
	if (kb.presses("a")){
		//player.x -= 25
		playerDirection = "left"
	}
	if (kb.presses("s")){
		//player.y += 25
		playerDirection = "down"
	}
	if (kb.presses("d")){
		//player.x += 25
		playerDirection = "right"
	}
	counter += 1
	if (counter > 15) {
		counter = 0
			bodypositionx.push(player.x)
			bodypositiony.push(player.y)
	if (bodypositionx.length > score) {
		bodypositionx.shift
	}
	if (bodypositiony.length > score) {
		bodypositiony.shift
	}
	
			
		if (playerDirection == "up") {
			player.y -=25
			
		}
		if (playerDirection == "left") {
			player.x -=25
			
		}
		if (playerDirection == "down") {
			player.y +=25
			
		}
		if (playerDirection == "right") {
			player.x +=25
			
		}
		if (Math.floor(player.x) > 24*25) {
			player.x = 0
		}
		if (Math.floor(player.y) > 24*25) {
			player.y = 0
		}
				if (Math.floor(player.x) < 0) {
			player.x = 24*25
		}
		if (Math.floor(player.y) <	 0) {
			player.y = 24*25
		}
	}
	if (Math.floor(apple.x) == Math.floor(player.x) && Math.floor(apple.y) == Math.floor(player.y)) {
			console.log("Hit")
			applegeneration()	
			score += 1
		}
		fill(255);	
		text(score, 25, 25);
		for (let i = 0; score > i; i ++) {
		square(bodypositionx[i],bodypositiony[i],25)
		console.log("abcdefghijklmnopqrstuvwxyz")
	}
}
function applegeneration () {
	apple.x = int(random(0,24)) * 25
	apple.y = int(random(0,24)) * 25
}

