import { Component, signal, OnInit, WritableSignal } from '@angular/core';
import { NgbModule } from '@ng-bootstrap/ng-bootstrap';
import { CommonModule } from '@angular/common';

export interface ChangeRecord {
  before: number;
  after: number;
}
@Component({
  selector: 'app-counter',
  standalone: true,
  imports: [NgbModule, CommonModule],
  templateUrl: './counter.component.html',
  styleUrl: './counter.component.css'
})
export class CounterComponent implements OnInit {
  nums: number[] = [1, 10, 100]
  currentValue: WritableSignal<number> = signal(0) //currentVal
  undo: ChangeRecord[] = []
  redo: ChangeRecord[] = []
  undoClicked = false;
  redoClicked = false;

  ngOnInit(): void {

  }

  onSubtractandAdd(num: number, operator: string) {
    let temp = {} as ChangeRecord; // promising typescript that values will be added later
    temp.before = this.currentValue(); //before addition or subtraction
    if (operator == '-') {
      this.currentValue.update(val => val - num)
    } else {
      this.currentValue.update(val => val + num)
    }
    // after addition or subtraction
    temp.after = this.currentValue()
    this.undo.push(temp)
    console.log(this.undo)
  }

  onUndo() {
    if (this.undo.length != 0) {
      let removed: ChangeRecord = this.undo.pop()!
      this.currentValue.set(removed?.before)
      this.redo.push(removed)
    }
  }
  onRedo() {
    if (this.redo.length != 0) {
      let removed: ChangeRecord = this.redo.pop()!
      this.currentValue.set(removed?.after)
      this.undo.push(removed)
    }
  }

}
