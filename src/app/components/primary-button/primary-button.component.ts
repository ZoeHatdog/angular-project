import { Component, input, output, EventEmitter } from '@angular/core';

@Component({
  selector: 'app-primary-button',
  standalone: true,
  template: `
    <button
      class="bg-blue-500 text-white w-full border px-5 py-2 rounded-xl shadow-md hover:bg-blue-700 hover:shadow-lg transition duration-300"
      (click)="btnClicked.emit()"
      [disabled]="disabled()"
    >
      {{ label() }}
    </button>
  `,
  styles: ``
})
export class PrimaryButtonComponent {
  label = input<string>('');
  disabled = input<boolean>(false); // direct boolean value, not function

  btnClicked = output<void>();
}
