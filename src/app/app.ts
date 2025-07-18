import { Component, Input, TemplateRef } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ProfiloComponent } from './components/profilo-component/profilo-component';

@Component({
  selector: 'app-root',
  imports: [CommonModule, ProfiloComponent],
  standalone: true,
  template: `
  <ng-template #tpl>
    <div>Questo blocco è nel template ma non visibile</div>
  </ng-template>

  <ng-template #hello let-name="user">
    <p>Ciao, {{ name }}</p>
  </ng-template>

  <ng-container *ngTemplateOutlet="hello; context: { user: 'Andrea' }"></ng-container>
  <ng-container *ngTemplateOutlet="hello; context: { user: 'Antonio' }"></ng-container>

  <ng-template #saluto let-lastName>
    <p>Salve, {{ lastName }}</p>
  </ng-template>

  <ng-container *ngTemplateOutlet="saluto; context: { $implicit: 'Bianchi' }"></ng-container>


  <ng-container *ngIf="user.loggedIn">
    <button>Logout</button>
  </ng-container>

  <div *ngIf="flag">Visibile solo se true</div>

  <ng-template ngFor let-item [ngForOf]="lista">
    <div>{{ item }}</div>
  </ng-template>


  <ng-container *ngIf="dati.length; else fallback">
    <ul>
      <li *ngFor="let d of dati">{{ d }}</li>
    </ul>
  </ng-container>

  <ng-template #fallback>
    <p>Nessun dato disponibile</p>
  </ng-template>

  <ng-container *ngComponentOutlet="currentComponent"></ng-container>

  <div ngNonBindable>
    {{ questo }} è testo letterale
  </div>

  `
})
export class App {
  user = {
    loggedIn: true
  }

  flag = true

  lista = [1, 2, 3]

  dati = []

  currentComponent = ProfiloComponent;
}
