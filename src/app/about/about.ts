import { Component, signal } from '@angular/core';
import { AboutSection } from './about-section/about-section';


@Component({
  selector: 'app-about',
  imports: [AboutSection],
  templateUrl: './about.html',
  styleUrl: './about.css',
})
export class About {
  protected readonly message = signal('About us');
}
