import { Component } from '@angular/core';

@Component({
  selector: 'app-time-converter',
  templateUrl: './time-converter.component.html'
})
export class TimeConverterComponent {

  value = 0;
  fromUnit = 'second';
  toUnit = 'minute';
  result = 0;

  // Base unit: second
  units: Record<string, number> = {
    millisecond: 0.001,
    second: 1,
    minute: 60,
    hour: 3600,
    day: 86400,
    week: 604800
  };

  convert(): void {
    const valueInSeconds = this.value * this.units[this.fromUnit];
    this.result = valueInSeconds / this.units[this.toUnit];
  }
  swapUnits(): void {
  const temp = this.fromUnit;
  this.fromUnit = this.toUnit;
  this.toUnit = temp;

  // Optional: auto-convert after swap
  this.convert();
}
}