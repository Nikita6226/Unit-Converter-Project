import { Component } from '@angular/core';

@Component({
  selector: 'app-area-converter',
  templateUrl: './area-converter.component.html'
})
export class AreaConverterComponent {

  value = 0;
  fromUnit = 'sqm';
  toUnit = 'sqkm';
  result = 0;

  // Base unit: square meter (m²)
  units: Record<string, number> = {
    sqm: 1,                 // square meter
    sqkm: 1_000_000,        // square kilometer
    sqcm: 0.0001,           // square centimeter
    sqmm: 0.000001,         // square millimeter
    acre: 4046.86,
    hectare: 10000,
    sqft: 0.092903,
    sqyd: 0.836127,
    sqmile: 2_589_988.11
  };

  convert(): void {
    const valueInSqMeters = this.value * this.units[this.fromUnit];
    this.result = valueInSqMeters / this.units[this.toUnit];
  }
  swapUnits(): void {
  const temp = this.fromUnit;
  this.fromUnit = this.toUnit;
  this.toUnit = temp;

  // Optional: auto-convert after swap
  this.convert();
}
}