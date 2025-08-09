import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';

@Component({
  selector: 'app-stopwatch',
  imports: [CommonModule,],
  templateUrl: './stopwatch.component.html',
  styleUrl: './stopwatch.component.scss'
})
export class StopwatchComponent {
  elapsedTime: number = 0;
  isRunning: boolean = false;
  intervalRef: any;

  startStop() {
    // this .isRunning ? this.stop() : this.startTimer();
    if (this.isRunning) {
      this.stop();
    } else {
      this.startTimer();
    }
  }

private startTimer() {
  this.isRunning = true;
  this.intervalRef = setInterval(() => {
    this.elapsedTime += 0.1;
  }, 100)
  console.log('stopwatch started.')
}

private stop() {
  
  clearInterval(this.intervalRef);
  this.isRunning = false;
  console.log('stopwatch stopped.')
}

reset() {
  this.elapsedTime = 0;
  this.isRunning = false;
  clearInterval(this.intervalRef);
  console.log('stopwatch reset.')
}

}
