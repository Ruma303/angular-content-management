import { Component } from '@angular/core';
import { ChildComponent } from './components/child-component/child-component';

@Component({
  selector: 'app-root',
  imports: [ChildComponent],
  standalone: true,
  template: `
    <child>
      <div footer>
        <p>Contenuto footer</p>
      </div>

      <div header>
        <p>Contenuto header</p>
      </div>

      <div>
        <p>Contenuto default</p>
      </div>
    </child>
  `
})
export class App { }
