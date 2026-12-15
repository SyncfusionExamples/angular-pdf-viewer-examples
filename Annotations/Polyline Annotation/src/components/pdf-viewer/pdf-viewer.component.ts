import { Component, ViewChild } from '@angular/core';
import { CommonModule } from '@angular/common';

import {
  PdfViewerModule,
  LinkAnnotationService,
  BookmarkViewService,
  MagnificationService,
  ThumbnailViewService,
  ToolbarService,
  NavigationService,
  TextSearchService,
  TextSelectionService,
  PrintService,
  AnnotationService,
  FormFieldsService,
  FormDesignerService,
  PageOrganizerService,
  PdfViewerComponent
} from '@syncfusion/ej2-angular-pdfviewer';

@Component({
  selector: 'app-pdf-viewer',
  standalone: true,
  imports: [CommonModule, PdfViewerModule],
  providers: [
    LinkAnnotationService,
    BookmarkViewService,
    MagnificationService,
    ThumbnailViewService,
    ToolbarService,
    NavigationService,
    TextSearchService,
    TextSelectionService,
    PrintService,
    AnnotationService,
    FormFieldsService,
    FormDesignerService,
    PageOrganizerService
  ],
  template: `
    <div class="pdf-viewer-container" style="margin: 50px 90px">

      <div class="control-section"
           style="margin-bottom: 12px; display: flex; gap: 10px; flex-wrap: wrap;">

        <button (click)="togglePolyLine()">
          Toggle PolyLine
        </button>

        <button (click)="addPolyLine()">
          Add Annotation
        </button>

        <button (click)="editPolyLine()">
          Edit Added Annotation
        </button>

        <button (click)="deleteAnnotation()">
          Delete Annotation
        </button>

      </div>

      <ejs-pdfviewer
        #pdfViewer
        id="container"
        [documentPath]="documentPath"
        [resourceUrl]="resourceUrl"
        [isAnnotationToolbarOpen]="true"
        [isCommandPanelOpen]="true"
        style="height: 640px; display: block">
      </ejs-pdfviewer>

    </div>
  `
})
export class PDFViewerComponent {

  @ViewChild('pdfViewer')
  public pdfViewer!: PdfViewerComponent;

  public documentPath =
    'https://cdn.syncfusion.com/content/pdf/pdf-succinctly.pdf';

  public resourceUrl =
    'https://cdn.syncfusion.com/ej2/31.2.2/dist/ej2-pdfviewer-lib';


  // Enable Polyline annotation drawing mode
  public togglePolyLine(): void {
    const viewer = this.pdfViewer as any;

    viewer.annotation.setAnnotationMode('Polyline');
  }


  // Add Polyline annotation programmatically
  public addPolyLine(): void {
    const viewer = this.pdfViewer as any;

    viewer.annotation.addAnnotation('Polyline', {
      pageNumber: 1,
      vertexPoints: [
        { x: 100, y: 100 },
        { x: 200, y: 150 },
        { x: 300, y: 100 }
      ],
      strokeColor: '#FF0000',
      thickness: 2,
      opacity: 1,
      author: 'Guest',
      subject: 'Polyline Annotation'
    });
  }


  // Edit the added Polyline annotation
  public editPolyLine(): void {
    const viewer = this.pdfViewer as any;

    let polyline = viewer.annotationCollection.find(
      (annotation: any) =>
        annotation.subject === 'Polyline Annotation'
    );

    if (polyline) {
      polyline.strokeColor = '#0000FF';
      polyline.thickness = 5;
      polyline.opacity = 0.5;
      polyline.subject = 'Edited Polyline';

      polyline.vertexPoints = [
        { x: 100, y: 100 },
        { x: 250, y: 200 },
        { x: 400, y: 120 }
      ];

      viewer.annotation.editAnnotation(polyline);
    }
  }


  // Delete the last annotation from the collection
  public deleteAnnotation(): void {
    const viewer = this.pdfViewer as any;

    if (
      viewer.annotationCollection &&
      viewer.annotationCollection.length > 0
    ) {
      viewer.annotation.deleteAnnotationById(
        viewer.annotationCollection[
          viewer.annotationCollection.length - 1
        ].annotationId
      );
    }
  }
}