import { Component } from '@angular/core';
import { HeroComponent } from '../../components/hero/hero.component';
import { GuideComponent } from '../../components/guide/guide.component';
import { ServicesGridComponent } from '../../components/services-grid/services-grid.component';
import { GalleryComponent } from '../../components/gallery/gallery.component';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [
    HeroComponent,
    GuideComponent,
    ServicesGridComponent,
    GalleryComponent
  ],
  template: `
    <app-hero />
    <app-guide />
    <app-services-grid />
    <app-gallery />
  `
})
export class HomeComponent {}
