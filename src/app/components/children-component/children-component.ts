import {
  Component,
  ContentChildren,
  ElementRef,
  QueryList,
  AfterContentInit
} from '@angular/core';

@Component({
  selector: 'children',
  standalone: true,
  template: `<ng-content></ng-content>`
})
export class ChildrenComponent implements AfterContentInit {

  @ContentChildren('section', { read: ElementRef })
  sections!: QueryList<ElementRef>;

  ngAfterContentInit() {
    this.sections.forEach((section, index) => {
      console.log(`Section ${index + 1}:`, section.nativeElement.textContent.trim());
    });
  }
}



