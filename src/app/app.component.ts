import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterOutlet } from '@angular/router';
import { MemoryComponent } from './memory/memory.component';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet, MemoryComponent, CommonModule],
  templateUrl: './app.component.html',
  styleUrl: './app.component.css'
})
export class AppComponent {
  title = 'memory-game';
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
