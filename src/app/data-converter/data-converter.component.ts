import { Component } from '@angular/core';

@Component({
  selector: 'app-data-converter',
  templateUrl: './data-converter.component.html'
})
export class DataConverterComponent {

  value = 0;
  fromUnit = 'byte';
  toUnit = 'kilobyte';
  result = 0;

  // Base unit: byte
  units: Record<string, number> = {
    bit: 0.125,                 // 1 bit = 1/8 byte
    byte: 1,
    kilobyte: 1024,
    megabyte: 1024 ** 2,
    gigabyte: 1024 ** 3,
    terabyte: 1024 ** 4
  };

  convert(): void {
    const valueInBytes = this.value * this.units[this.fromUnit];
    this.result = valueInBytes / this.units[this.toUnit];
  }
  swapUnits(): void {
  const temp = this.fromUnit;
  this.fromUnit = this.toUnit;
  this.toUnit = temp;

  // Optional: auto-convert after swap
  this.convert();
}
}