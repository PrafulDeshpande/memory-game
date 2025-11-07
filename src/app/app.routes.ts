import { Routes, Scroll } from '@angular/router';
import { GameContainerComponent } from './components/memory-game/game-container/game-container.component';
import { ScrollingGalleryComponent } from './components/infinity-tiles/scrolling-gallery/scrolling-gallery.component';
import { CounterComponent } from './components/counter/counter.component';

export const routes: Routes = [
    { path: 'memory-game', component: GameContainerComponent },
    { path: 'infinity-tiles', component: ScrollingGalleryComponent },
    { path: 'counter', component: CounterComponent }
];
