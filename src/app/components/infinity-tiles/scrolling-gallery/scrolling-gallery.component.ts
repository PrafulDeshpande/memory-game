import { Component } from '@angular/core';
import { ScrollingRowComponent } from '../scrolling-row/scrolling-row.component';

@Component({
  selector: 'app-scrolling-gallery',
  standalone: true,
  imports: [ScrollingRowComponent],
  templateUrl: './scrolling-gallery.component.html',
  styleUrl: './scrolling-gallery.component.css'
})
export class ScrollingGalleryComponent {

  playState: boolean = true;

  onPlayPauseClick() {
    this.playState = !this.playState;
  }
}
