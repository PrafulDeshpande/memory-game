import { Component } from '@angular/core';
import { MemoryComponent } from '../memory/memory.component';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-game-container',
  standalone: true,
  imports: [MemoryComponent, CommonModule],
  templateUrl: './game-container.component.html',
  styleUrl: './game-container.component.css'
})
export class GameContainerComponent {
  loadGame: boolean = false
  count: number = 0
  onPlay() {
    this.loadGame = true;
  }
  isEmpty(_count: number) {
    this.count = _count
    if (this.count == 36) {
      this.loadGame = false;
    }
  }
}
