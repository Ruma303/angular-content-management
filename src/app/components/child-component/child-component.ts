import { Component, ContentChild, ElementRef } from '@angular/core';

@Component({
  selector: 'child',
  imports: [],
  template: `
    <div class="wrapper">
      <ng-content select="[footer]"></ng-content>
      <ng-content select="[header]"></ng-content>
      <ng-content></ng-content>
    </div>
  `,
  styles: ``
})
export class ChildComponent {

  @ContentChild('footer', { read: ElementRef }) footer!: ElementRef;
  @ContentChild('header', { read: ElementRef }) header!: ElementRef;

  ngAfterContentInit() {
    console.log('Footer:', this.footer?.nativeElement?.textContent);
    console.log('Header:', this.header?.nativeElement?.textContent);
  }
}
