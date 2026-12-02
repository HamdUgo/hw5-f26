var video;

window.addEventListener("load", function() {
	console.log("Good job opening the window")
	
	// Page Load
	video = document.querySelector("#player1");
	video.autoplay = false;
	video.loop = false;
	console.log("Autoplay is set to " + video.autoplay);
	console.log("Loop is set to " + video.loop);

	// Play button
	document.querySelector("#play").addEventListener("click", function() {
		console.log("Play Video");
		video.play();
		document.querySelector("#volume").innerHTML = Math.round(video.volume * 100) + "%";
	});

	// Pause button
	document.querySelector("#pause").addEventListener("click", function() {
		console.log("Pause Video");
		video.pause();
	});

	// Slow down
	document.querySelector("#slower").addEventListener("click", function() {
		video.playbackRate = video.playbackRate * 0.9;
		console.log("New speed is " + video.playbackRate);
	});

	// Speed up
	document.querySelector("#faster").addEventListener("click", function() {
		video.playbackRate = video.playbackRate / 0.9;
		console.log("New speed is " + video.playbackRate);
	});

	// Skip ahead
	document.querySelector("#skip").addEventListener("click", function() {
		if (video.currentTime + 10 >= video.duration) {
			video.currentTime = 0;
		} else {
			video.currentTime = video.currentTime + 10;
		}
		console.log("Current location is " + video.currentTime);
	});

	// Mute
	document.querySelector("#mute").addEventListener("click", function() {
		if (video.muted) {
			video.muted = false;
			this.innerHTML = "Mute";
		} else {
			video.muted = true;
			this.innerHTML = "Unmute";
		}
		console.log("Muted is " + video.muted);
	});

	// Volume slider
	document.querySelector("#slider").addEventListener("input", function() {
		video.volume = this.value / 100;
		document.querySelector("#volume").innerHTML = this.value + "%";
		console.log("Volume is " + video.volume);
	});

	// Styled
	document.querySelector("#vintage").addEventListener("click", function() {
		video.classList.add("oldSchool");
	});

	// Original
	document.querySelector("#orig").addEventListener("click", function() {
		video.classList.remove("oldSchool");
	});
});

