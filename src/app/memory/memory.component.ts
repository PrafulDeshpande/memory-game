import { Component, EventEmitter, OnInit, Output, Input } from '@angular/core';
import { CommonModule } from '@angular/common';

export interface gridVal {
  isHidden: boolean;
  val: number;
  isRemoved?: boolean;
  isDisabled: boolean
}

const emptyCell: gridVal = { val: 0, isHidden: true, isRemoved: true, isDisabled: true };
@Component({
  selector: 'app-memory',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './memory.component.html',
  styleUrl: './memory.component.css'
})
export class MemoryComponent implements OnInit {

  ngOnInit(): void {
    this.gridData = this.generateRandomNum();
    console.log(this.gridData)

  }
  @Input({ required: true }) emptyCellsCount!: number;
  @Output() countChange = new EventEmitter<number>();
  prevRowIdx: number = -1
  prevColIdx: number = -1
  allcellsDisabled: boolean = false
  len: number = 6
  gridData!: gridVal[][]
  get randomNum() {
    // creates a random number from 1 to 18
    return Math.floor(Math.random() * 18) + 1;
  }

  increment() {
    this.emptyCellsCount += 2;
    this.countChange.emit(this.emptyCellsCount)
  }

  // take cares a  number is repeated only two times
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


  generateRandomNum() {
    let data: gridVal[][] = []
    let countNum: { [index: number]: any } = {}
    for (let row = 0; row < this.len; row++) {
      let newArray: gridVal[] = [];
      for (let col = 0; col < this.len; col++) {
        let temp: gridVal = { isHidden: true, val: -1, isDisabled: false }
        // check whether the value exists or not
        this.checkDuplicacy(countNum, temp)
        newArray.push(temp)
      }
      data.push(newArray)
    }
    // console.log(data)
    return data
  }


  isValidClick(): boolean {
    return this.prevColIdx !== -1 && this.prevRowIdx !== -1;
  }


  // FIX 
  deleteCards() {

  }

  checkVals(rowIdx: number, colIdx: number) {
    this.allcellsDisabled = true;
    if (this.gridData[rowIdx][colIdx].val === this.gridData[this.prevRowIdx][this.prevColIdx].val) {
      setTimeout(() => {
        this.gridData[rowIdx][colIdx] = { ...emptyCell };
        this.gridData[this.prevRowIdx][this.prevColIdx] = { ...emptyCell };
        this.prevColIdx = -1;
        this.prevRowIdx = -1;
        this.allcellsDisabled = false;
        //can it be outside settimeout? FIXME 
        this.increment()
      }, 3000)
    }
    else {
      setTimeout(() => {
        this.gridData[rowIdx][colIdx].isHidden = true;
        this.gridData[rowIdx][colIdx].isDisabled = false;
        this.gridData[this.prevRowIdx][this.prevColIdx].isHidden = true;
        this.gridData[this.prevRowIdx][this.prevColIdx].isDisabled = false;
        this.prevColIdx = -1;
        this.prevRowIdx = -1;
        this.allcellsDisabled = false;
      }, 3000)
    }

  }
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


    // console.log('rowIndex: ', rowIndex, 'colIndex: ', colIndex)
    // console.log(this.prevColIdx, this.prevRowIdx)
  }
}
