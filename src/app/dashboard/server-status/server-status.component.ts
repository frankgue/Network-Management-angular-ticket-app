import { AfterViewInit, Component, DestroyRef, inject, OnDestroy, OnInit } from '@angular/core';
import { NgClass } from '../../../../node_modules/@angular/common/common_module.d-NEF7UaHr';

@Component({
  selector: 'app-server-status',
  templateUrl: './server-status.component.html',
  styleUrl: './server-status.component.css',
})
export class ServerStatusComponent implements OnInit, OnDestroy, AfterViewInit {
  currentStatus: 'online' | 'offline' | 'unknown' = 'online';
  private interval?: ReturnType<typeof setInterval>
  private destroyRef = inject(DestroyRef)

  constructor() {}

  ngOnInit(): void {
    this.interval = setInterval(() => {
      const rnd = Math.random(); // Returns a pseudorandom number between 0 and 1.
      if (rnd < 0.5) {
        this.currentStatus = 'online';
      } else if (rnd < 0.9) {
        this.currentStatus = 'offline';
      }
    }, 5000);

    this.destroyRef.onDestroy(() => {
      clearInterval(this.interval)
    })
  }
  
  ngAfterViewInit(): void {
    console.log("AFTER VIEW INIT");
    
  }

  ngOnDestroy(): void {
    clearTimeout(this.interval);
  }

}
