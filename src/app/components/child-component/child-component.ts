import { Component } from '@angular/core';

@Component({
  selector: 'child',
  imports: [],
  template: `
    <div>
      <!-- Viene proiettato il contenuto con attributo [footer] -->
      <ng-content select="[footer]"></ng-content>

      <!-- Viene proiettato il contenuto con attributo [header] -->
      <ng-content select="[header]"></ng-content>

      <!-- Viene proiettato tutto il resto del contenuto -->
      <ng-content></ng-content>
    </div>
  `,
  styles: ``
})
export class ChildComponent {

}
