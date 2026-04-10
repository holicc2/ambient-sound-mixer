export class soundManager {
	constructor() {
		this.audioElements = new Map();
		this.isPlaying = false;
		console.log('Soundmanager created');
	}

	// Load a sound
	loadSound(soundId, filePath) {
		try {
			console.log(`Loading sound ${soundId} from ${filePath}.`);
			const audio = new Audio();
			audio.src = filePath;
			audio.loop = true;
			audio.preload = 'metadata';

			// Add sound to audio elements map
			this.audioElements.set(soundId, audio);
		} catch (error) {
			console.error(`Failed to load sound ${soundId} from ${filePath}`);
			return false;
		}
	}

	async playSound(soundId) {
		const audio = this.audioElements.get(soundId);

		if (audio) {
			try {
				await audio.play();
				console.log(`Playing: ${soundId}`);
				return true;
			} catch (error) {
				console.error(`Failed to play ${soundId}`, error);
			}
		}
	}

	// Pause a specific sound
	pauseSound(soundId) {
		const audio = this.audioElements.get(soundId);

		if (audio && !audio.paused) {
			audio.pause();
			console.log(`paused ${soundId}`);
		}
	}

	// Set volume for a specific sound
	setVolume(soundId, volume) {
		const audio = this.audioElements.get(soundId);

		if (!audio) {
			console.log(`Sound ${soundId} not found`);
			return false;
		}

		// Convert 0-100 to 0-1
		audio.volume = volume / 100;
		return true;
	}

	// Play all sounds
	playAll() {
		for (const [soundId, audio] of this.audioElements) {
			if (audio.paused) {
				audio.play();
			}
		}

		this.isPlaying = true;
	}

	// Play all sounds
	pauseAll() {
		for (const [soundId, audio] of this.audioElements) {
			if (!audio.paused) {
				audio.pause();
			}
		}

		this.isPlaying = false;
	}

    	// Play all sounds
	stopAll() {
		for (const [soundId, audio] of this.audioElements) {
			if (!audio.paused) {
				audio.pause();
			}
            audio.currentTime = 0; // Reset to the beginning
		}
		this.isPlaying = false;
	}
}
