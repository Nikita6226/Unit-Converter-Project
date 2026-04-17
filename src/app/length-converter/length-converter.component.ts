import { Component } from '@angular/core';

@Component({
  selector: 'app-length-converter',
  templateUrl: './length-converter.component.html'
})
export class LengthConverterComponent {

  value = 0;
  fromUnit = 'meter';
  toUnit = 'kilometer';
  result = 0;

  // Base unit: meter
  units: Record<string, number> = {
    meter: 1,
    kilometer: 1000,
    centimeter: 0.01,
    millimeter: 0.001,
    mile: 1609.34,
    yard: 0.9144,
    foot: 0.3048,
    inch: 0.0254
  };

  convert(): void {
    const valueInMeters = this.value * this.units[this.fromUnit];
    this.result = valueInMeters / this.units[this.toUnit];
  }
  swapUnits(): void {
  const temp = this.fromUnit;
  this.fromUnit = this.toUnit;
  this.toUnit = temp;

  // Optional: auto-convert after swap
  this.convert();
}
}