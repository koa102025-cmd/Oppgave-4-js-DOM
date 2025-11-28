const mood = [
	{
		emoji: "😎",
		text: "You are cool today!",
		color: "#c52a25ff",
	},
	{
		emoji: "🌿",
		text: "Calm and balanse",
		color: "#2cbc5eff",
	},
	{
		emoji: "🔥",
		text: "Full of energy!",
		color: "#ff6b00",
	},
	{
		emoji: "💤",
		text: "A bit sleepy, take it slow.",
		color: "#6f7faa",
	},
	{
		emoji: "😊",
		text: "Good vibes only!",
		color: "#ffd84d",
	},
	{
		emoji: "🤨",
		text: "Something feels strange today…",
		color: "#c49ad1",
	},
	{
		emoji: "💡",
		text: "Creative spark activated!",
		color: "#ffe066",
	},
	{
		emoji: "🌧️",
		text: "A little gloomy, but that’s okay.",
		color: "#8ba2b9",
	},
	{
		emoji: "🌞",
		text: "Sunny and positive!",
		color: "#ffcf33",
	},
	{
		emoji: "🎵",
		text: "Feeling musical today!",
		color: "#ff8c42",
	},
	{
		emoji: "🏃‍♂️",
		text: "Ready to move and exercise!",
		color: "#6bcf95",
	},
	{
		emoji: "🛋️",
		text: "Relaxing and cozy vibes",
		color: "#d9c4f7",
	},
	{
		emoji: "📚",
		text: "Time to learn something new",
		color: "#91a7ff",
	},
	{
		emoji: "🌙",
		text: "Quiet night mood",
		color: "#4b3f72",
	},
	{
		emoji: "🍀",
		text: "Feeling lucky and hopeful",
		color: "#00c49a",
	},
	{
		emoji: "🍫",
		text: "Sweet tooth activated!",
		color: "#b5651d",
	},
	{
		emoji: "⚡",
		text: "Full of sudden ideas!",
		color: "#ffd32a",
	},
	{
		emoji: "🖌️",
		text: "Inspired for creativity",
		color: "#ff6bcb",
	},
	{
		emoji: "🌊",
		text: "Feeling calm like the ocean",
		color: "#2a9d8f",
	},
];

const button = document.getElementById("btn");
const colorBox = document.getElementById("color-box");
const h1 = document.querySelector("h1");
const main = document.querySelector("main");

const text = document.createElement("p");
text.id = "text";
colorBox.prepend(text);

const emoji = document.createElement("p");
emoji.id = "emoji";
colorBox.prepend(emoji);

const divTrio = document.createElement("div");
divTrio.id = "div-trio";
main.appendChild(divTrio);

const removeBtn = document.createElement("button");
removeBtn.innerText = "Remove moods";
removeBtn.className = "btn";
removeBtn.style.display = "none";
removeBtn.style.margin = "10px";
removeBtn.style.fontSize = "16px";

button.addEventListener("click", chooseMood);

//created elements

function chooseMood() {
	let random = mood[Math.floor(Math.random() * mood.length)];

	//if same mood then changes random element
	random = ifSameMood(random);

	//putting styles on the files
	//rewrites innerText of text og emoji element
	stylingEl(random);

	divTrio.style.display = "block";

	//making a block that saves emojies
	moodTrio(random);
	if (divTrio.children.length < 12) {
		divTrio.appendChild(emoji.cloneNode(true));
	}
	removeBtn.style.display = "block";

	divTrio.appendChild(removeBtn);
	removeBtn.addEventListener("click", removeMoods);
}

function stylingEl(random) {
	emoji.innerText = random.emoji;

	text.innerText = random.text;
	text.style.color = random.color;
	colorBox.style.backgroundColor = random.color;
	h1.style.display = "none";
}

function ifSameMood(random) {
	while (emoji.innerText === random.emoji && emoji.innerText !== "") {
		random = mood[Math.floor(Math.random() * mood.length)];
	}
	return random;
}

function moodTrio(random) {
	divTrio.style.backgroundColor = random.color;
	console.log("hi");
	removeBtn.style.display = "block";
}

function removeMoods() {
	divTrio.innerHTML = "";
	divTrio.style.display = "none";
}
