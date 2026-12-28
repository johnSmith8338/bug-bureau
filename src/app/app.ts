import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { BugForm } from './components/bug-form/bug-form';

@Component({
  selector: 'app-root',
  imports: [BugForm],
  templateUrl: './app.html',
  styleUrl: './app.scss'
})
export class App {
  protected readonly title = signal('bug-bureau');
}
