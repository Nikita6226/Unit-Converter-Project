import { Component } from '@angular/core';

@Component({
  selector: 'app-mass-converter',
  templateUrl: './mass-converter.component.html'
})
export class MassConverterComponent {

  value = 0;
  fromUnit = 'kilogram';
  toUnit = 'gram';
  result = 0;

  // Base unit: kilogram (kg)
  units: Record<string, number> = {
    kilogram: 1,
    gram: 0.001,
    milligram: 0.000001,
    tonne: 1000,
    pound: 0.453592,
    ounce: 0.0283495
  };

  convert(): void {
    const valueInKg = this.value * this.units[this.fromUnit];
    this.result = valueInKg / this.units[this.toUnit];
  }
  swapUnits(): void {
  const temp = this.fromUnit;
  this.fromUnit = this.toUnit;
  this.toUnit = temp;

  // Optional: auto-convert after swap
  this.convert();
}
}