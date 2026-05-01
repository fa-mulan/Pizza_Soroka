import { Component, signal } from '@angular/core';
import { AboutItem } from '../about-item/about-item';

@Component({
  selector: 'app-about-section',
  imports: [AboutItem],
  templateUrl: './about-section.html',
  styleUrl: './about-section.css',
})
export class AboutSection {
protected readonly sectionMessage = signal('About section');

protected readonly newsArray = signal([
  { newsName: 'News1', newsDate: '14/01/2026' },
  { newsName: 'News2', newsDate: '22/02/2026' },
  { newsName: 'News3', newsDate: '05/03/2026' },
  { newsName: 'News4', newsDate: '28/03/2026' }
]);

}
 