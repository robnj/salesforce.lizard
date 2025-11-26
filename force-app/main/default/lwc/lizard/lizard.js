import { LightningElement, track } from 'lwc';
// Import your static resources
import myImage from '@salesforce/resourceUrl/tomthelizard';
import myAudio from '@salesforce/resourceUrl/tomthelizardaudio';

export default class AudioImageButton extends LightningElement {
    @track showImage = false;

    imageUrl = myImage;
    audioUrl = myAudio;
    handleClick() {
        // Play audio
        const audio = this.template.querySelector('.audio-player');
        if (audio) {
            audio.currentTime = 0; // restart if previously played
            audio.play();
        }

        // Show image
        this.showImage = true;

        // Hide after 500ms
        setTimeout(() => {
            this.showImage = false;
        }, 350);
    }
}