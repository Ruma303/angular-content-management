import { Component } from '@angular/core';
import { ChildComponent } from './components/child-component/child-component';
import { ChildrenComponent } from './components/children-component/children-component';

@Component({
  selector: 'app-root',
  imports: [ChildComponent, ChildrenComponent],
  standalone: true,
  template: `
    <child>
      <div #footer>
        <p>Contenuto footer</p>
      </div>

      <div #header>
        <p>Contenuto header</p>
      </div>

      <div>
        <p>Contenuto default</p>
      </div>
    </child>

    <children>
      <div #section>
        <p>Sezione 1</p>
      </div>

      <div #section>
        <p>Sezione 2</p>
      </div>

      <div #section>
        <p>Sezione 3</p>
      </div>
    </children>
  `
})
export class App { }
