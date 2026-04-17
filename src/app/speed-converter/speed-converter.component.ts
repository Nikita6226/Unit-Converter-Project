import { Component } from '@angular/core';

@Component({
  selector: 'app-speed-converter',
  templateUrl: './speed-converter.component.html'
})
export class SpeedConverterComponent {

  value = 0;
  fromUnit = 'mps';
  toUnit = 'kmph';
  result = 0;

  // Base unit: meters per second (m/s)
  units: Record<string, number> = {
    mps: 1,          // meter/second
    kmph: 0.277778,  // kilometer/hour
    mph: 0.44704,   // mile/hour
    fps: 0.3048,    // foot/second
    knot: 0.514444  // knot (nautical mile/hour)
  };

  convert(): void {
    const valueInMps = this.value * this.units[this.fromUnit];
    this.result = valueInMps / this.units[this.toUnit];
  }
  swapUnits(): void {
  const temp = this.fromUnit;
  this.fromUnit = this.toUnit;
  this.toUnit = temp;

  // Optional: auto-convert after swap
  this.convert();
}
}