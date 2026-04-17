import { Component } from '@angular/core';

@Component({
  selector: 'app-weight-converter',
  templateUrl: './weight-converter.component.html'
})
export class WeightConverterComponent {
  value = 0;
  fromUnit = 'kg';
  toUnit = 'g';
  result = 0;

  units: any = {
    kg: 1,
    g: 0.001,
    mg: 0.000001,
    lb: 0.453592
  };

  convert() {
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