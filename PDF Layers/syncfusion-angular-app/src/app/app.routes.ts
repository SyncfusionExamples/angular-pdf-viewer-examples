import { Routes } from '@angular/router';
import { PDFViewerComponent } from '../components/pdf-viewer/pdf-viewer.component';

export const routes: Routes = [
  { path: '', component: PDFViewerComponent },
  { path: '**', redirectTo: '' }
];
