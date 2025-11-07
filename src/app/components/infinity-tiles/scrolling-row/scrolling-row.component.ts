import {
  afterNextRender,
  AfterViewInit, Component, computed, effect, ElementRef, input, Input, OnChanges,
  OnInit, Signal, SimpleChanges, ViewChild
} from '@angular/core';

@Component({
  selector: 'scrolling-row',
  standalone: true,
  imports: [],
  templateUrl: './scrolling-row.component.html',
  styleUrl: './scrolling-row.component.css',
})
export class ScrollingRowComponent implements AfterViewInit {

  @Input({ required: true }) playState!: boolean;

  scrollDuration = {
    'puppyScrollTime': 0,
    'catScrollTime': 0
  }
  // Current X position of row1, row2 i.e. how far it travelled
  private currentXRow1 = 0;
  private currentXRow2 = 0;

  // Scrolling speeds in pixels per second
  private speedRow1 = 100;
  private speedRow2 = 50;

  // Hover states for both rows
  isHoveredRow1: boolean = false;
  isHoveredRow2: boolean = false;

  clickedImg: string = '';

  private animationIdRow1!: number;
  private animationIdRow2!: number;

  // Arrays of image URLs for puppies
  puppies = [
    "https://frontendeval.com/images/puppy-1.jpeg",
    "https://frontendeval.com/images/puppy-2.jpeg",
    "https://frontendeval.com/images/puppy-3.jpeg",
    "https://frontendeval.com/images/puppy-4.jpeg",
    "https://frontendeval.com/images/puppy-5.jpeg",
    "https://frontendeval.com/images/puppy-6.jpeg",
    "https://frontendeval.com/images/puppy-7.jpeg",
    "https://frontendeval.com/images/puppy-8.jpeg",
    "https://frontendeval.com/images/puppy-9.jpeg",
    "https://frontendeval.com/images/puppy-10.jpeg",
    "https://frontendeval.com/images/puppy-11.jpeg",
    "https://frontendeval.com/images/puppy-12.jpeg",
  ];

  // Array of kitten image URLs
  kittens = [
    "https://frontendeval.com/images/kitten-1.jpeg",
    "https://frontendeval.com/images/kitten-2.jpeg",
    "https://frontendeval.com/images/kitten-3.jpeg",
    "https://frontendeval.com/images/kitten-4.jpeg",
    "https://frontendeval.com/images/kitten-5.jpeg",
    "https://frontendeval.com/images/kitten-6.jpeg",
    "https://frontendeval.com/images/kitten-7.jpeg",
    "https://frontendeval.com/images/kitten-8.jpeg",
    "https://frontendeval.com/images/kitten-9.jpeg",
    "https://frontendeval.com/images/kitten-10.jpeg",
    "https://frontendeval.com/images/kitten-11.jpeg",
    "https://frontendeval.com/images/kitten-12.jpeg",
  ];

  // References to the scroll track elements for both rows
  @ViewChild('scrollTrackRow1') scrollTrackRow1!: ElementRef;
  @ViewChild('scrollTrackRow2') scrollTrackRow2!: ElementRef;

  /**
   * Starts the scrolling animations after the view initializes.
   */
  ngAfterViewInit() {
    // Start animations for both rows
    this.animate('row1');
    this.animate('row2');
  }

  /**
   * Detects any changes to the input bound parameters.
   * Cancels the animation if playState is false else plays.       
   * @param changes 
   */
  ngOnChanges(changes: SimpleChanges): void {
    this.playState = changes['playState']['currentValue'];
    const previousValue = changes['playState']['previousValue']
    if (previousValue !== undefined) {
      if (!this.playState) {
        cancelAnimationFrame(this.animationIdRow1)
        cancelAnimationFrame(this.animationIdRow2)
      } else {
        this.animate('row1');
        this.animate('row2');
      }
    }
  }

  // computed(()=>)
  /**
   * Handles hover state changes for the specified row.
   * @param hovered 
   * @param rowId 
   */
  onRowHover(hovered: boolean, rowId: 'row1' | 'row2') {
    if (rowId === 'row1') this.isHoveredRow1 = hovered;
    if (rowId === 'row2') this.isHoveredRow2 = hovered;
  }

  /**
   * Animates the scrolling of the specified row.
   * Speed is halved when hovered.
   * Sets up a recursive animation loop using requestAnimationFrame.
   * Current X position is updated and reset when it exceeds half the scroll width. 
   * Current X position is calculated based on speed and frame rate (assumed 60fps). 
   * @param rowId 
   */
  animate(rowId: 'row1' | 'row2') {
    const animationStep = () => {
      let speed = rowId === 'row1' ? this.speedRow1 : this.speedRow2;
      if (rowId === 'row1' && this.isHoveredRow1) {
        speed = speed / 2;
      }

      if (rowId === 'row2' && this.isHoveredRow2) {
        speed = speed / 2;
      }

      if (rowId === 'row1') {
        this.currentXRow1 -= (speed * (1 / 60));
        if (this.currentXRow1 <= -this.scrollTrackRow1.nativeElement.scrollWidth / 2) {
          this.currentXRow1 = 0;
        }
        this.scrollTrackRow1.nativeElement.style.transform = `translateX(${this.currentXRow1}px)`;
        // Continue the animation loop
        this.animationIdRow1 = requestAnimationFrame(animationStep);
      }

      if (rowId === 'row2') {
        this.currentXRow2 -= (speed * (1 / 60));
        if (this.currentXRow2 <= -this.scrollTrackRow2.nativeElement.scrollWidth / 2) {
          this.currentXRow2 = 0;
        }
        this.scrollTrackRow2.nativeElement.style.transform = `translateX(${this.currentXRow2}px)`;
        this.animationIdRow2 = requestAnimationFrame(animationStep);
      }

    }
    animationStep();

  }

  /**
   * The user selected image is displayed on the UI.
   *     
   * @param idx 
   * @param rowId 
   */
  onImgClick(idx: number, rowId: string) {
    if (rowId === 'row1') {
      this.clickedImg = this.puppies[idx];
    }
    if (rowId === 'row2') {
      this.clickedImg = this.kittens[idx];
    }
  }

  /**
   * When user hovers on the image the opacity is adjusted and set. 
   * 
   * @param idx
   * @param isImgHovered 
   * @param rowId 
   */
  onImgHover(idx: number, isImgHovered: boolean, rowId: 'row1' | 'row2') {
    if (rowId == 'row1') {
      this.scrollTrackRow1.nativeElement.children[idx].style.opacity = isImgHovered ? '0.5' : '1.0';
    }
    if (rowId == 'row2') {
      this.scrollTrackRow2.nativeElement.children[idx].style.opacity = isImgHovered ? '0.5' : '1.0';
    }
  }
  /**
 * Calculates animation durations based on number of images.
 * Traditional approach using CSS animations is replaced with requestAnimationFrame for smoother control.
 * @returns scrollDuration object with calculated times
 */
  // animationDuration() {
  //   // Total width of each image = width + margin approx 210px
  //   const Puppywidth = (this.puppies.length * 210);
  //   const kittenWidth = (this.kittens.length * 210);
  //   this.scrollDuration.puppyScrollTime = Puppywidth / 40;
  //   this.scrollDuration.catScrollTime = kittenWidth / 20;
  //   return this.scrollDuration;
  // }
}
