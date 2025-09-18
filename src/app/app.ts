import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { CreateDialog } from './create-dialog/create-dialog';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet,CreateDialog],
  templateUrl: './app.html',
  styleUrls: ['./app.scss']
})
export class App {
  protected readonly title = signal('mask');
}
