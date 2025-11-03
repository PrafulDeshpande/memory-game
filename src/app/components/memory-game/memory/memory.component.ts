import { Component, EventEmitter, OnInit, Output, Input, OnDestroy } from '@angular/core';
import { CommonModule } from '@angular/common';
import { timer, Subject, takeUntil } from 'rxjs';
import { GridVal } from '../../../models/grid-val.model';



@Component({
  selector: 'app-memory',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './memory.component.html',
  styleUrl: './memory.component.css'
})
export class MemoryComponent implements OnInit, OnDestroy {

  // Define input property to receive count of empty cells
  @Input({ required: true }) emptyCellsCount!: number;

  // Define output property to emit changes in count of empty cells
  @Output() countChange = new EventEmitter<number>();

  // Previous selected cell indices
  prevRowIdx: number = -1;

  // Previous selected cell indices
  prevColIdx: number = -1;

  // Disable all cells flag
  allcellsDisabled: boolean = false;

  // Grid size
  len: number = 6;

  // 2D array to hold grid data
  gridData!: GridVal[][];

  // Reference empty cell object
  emptyCell: GridVal = {
    val: 0,
    isHidden: true,
    isRemoved: true,
    isDisabled: true
  };

  // Subject to manage unsubscription
  private destroy$ = new Subject<void>();

  // Lifecycle hook - OnInit
  ngOnInit(): void {
    this.gridData = this.generateRandomNum();
    // console.log(this.gridData)
  }

  /**
   * Generates a random number between 1 and 18.
   */
  get randomNum() {
    return Math.floor(Math.random() * 18) + 1;
  }

  /**
   * Increments the count of empty cells and emits the updated count.
   */
  increment() {
    this.emptyCellsCount += 2;
    this.countChange.emit(this.emptyCellsCount)
  }

  /**
   * Checks and assigns a unique number to the grid cell,
   * ensuring each number appears exactly twice in the grid.
   * @param _countNum       
   * @param _temp 
   */
  checkDuplicacy(_countNum: any, _temp: any) {
    let num = this.randomNum;
    _temp['val'] = num

    if (!_countNum.hasOwnProperty(num)) {
      _countNum[num] = 1;
    }
    else if (_countNum[num] != 2) {
      _countNum[num] += 1;
    }

    else {
      this.checkDuplicacy(_countNum, _temp);
    }
  }

  /**
   * Generates a 6x6 grid with random numbers ensuring,
   * each number appears exactly twice.
   * @returns 2D array representing the grid.
   */
  generateRandomNum() {
    let data: GridVal[][] = []
    let countNum: { [index: number]: any } = {}
    for (let row = 0; row < this.len; row++) {
      let newArray: GridVal[] = [];
      for (let col = 0; col < this.len; col++) {
        let temp: GridVal = { isHidden: true, val: -1, isDisabled: false }
        // check whether the value exists or not
        this.checkDuplicacy(countNum, temp)
        newArray.push(temp)
      }
      data.push(newArray)
    }
    return data
  }

  /**
   * Checks if a previous cell has been clicked.
   * @returns True if a previous cell is selected; otherwise, false.
   */
  isValidClick(): boolean {
    return this.prevColIdx !== -1 && this.prevRowIdx !== -1;
  }

  /**
   * Resets the previous cell indices and enables all cells.
   */
  setToEnable() {
    this.prevColIdx = -1;
    this.prevRowIdx = -1;
    this.allcellsDisabled = false;
  }

  /**
   * Compares the values of the currently selected cell with the previously selected cell.
   * If they match, both cells are marked as removed; otherwise, they are hidden again.
   * Unsubscribes when the component is destroyed using takeUntil.
   * @param rowIdx 
   * @param colIdx 
   */ 
  checkVals(rowIdx: number, colIdx: number) {
    this.allcellsDisabled = true;
    const match = this.gridData[rowIdx][colIdx].val === this.gridData[this.prevRowIdx][this.prevColIdx].val
    timer(2000).pipe(takeUntil(this.destroy$)).subscribe(() => {
      if (match) {
        this.gridData[rowIdx][colIdx] = { ...this.emptyCell };
        this.gridData[this.prevRowIdx][this.prevColIdx] = { ...this.emptyCell };
        this.increment();
      }
      else {
        this.gridData[rowIdx][colIdx].isHidden = true;
        this.gridData[this.prevRowIdx][this.prevColIdx].isHidden = true;
        this.gridData[rowIdx][colIdx].isDisabled = false;
        this.gridData[this.prevRowIdx][this.prevColIdx].isDisabled = false;
      }
      this.setToEnable();
    });
  }

  /**
   * Handles the click event on a grid cell.
   * @param rowIndex    
   * @param colIndex 
   */
  onClick(rowIndex: number, colIndex: number) {
    this.gridData[rowIndex][colIndex].isHidden = false;
    this.gridData[rowIndex][colIndex].isDisabled = true;
    // isValidClick a boolean checks initially whether the prev col and row vals are set or not
    if (!this.isValidClick()) {
      this.prevColIdx = colIndex;
      this.prevRowIdx = rowIndex;
    }
    else {
      this.checkVals(rowIndex, colIndex);
    }
  }

  /**
   * Lifecycle hook - OnDestroy
   * Cleans up subscriptions to prevent memory leaks.
   */
  ngOnDestroy(): void {
    this.destroy$.next();
    this.destroy$.complete();
  }

}
