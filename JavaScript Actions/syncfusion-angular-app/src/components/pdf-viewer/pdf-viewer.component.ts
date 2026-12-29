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

      <div
        class="control-section"
        style="margin-bottom: 12px; display: flex; gap: 10px; flex-wrap: wrap;">

        <button (click)="addFormatTextboxFields()">
          Add Format Textbox Fields
        </button>

        <button (click)="addFormatDropDownFields()">
          Add Format Dropdown Fields
        </button>

        <button (click)="addCalculateTextboxFields()">
          Add Calculate Textbox Fields
        </button>

        <button (click)="addCalculateDropDownFields()">
          Add Calculate Dropdown Fields
        </button>

      </div>

      <ejs-pdfviewer
        #pdfViewer
        id="container"
        [documentPath]="documentPath"
        [resourceUrl]="resourceUrl"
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

  // ==========================================
  // ADD FORMAT TEXTBOX FIELDS
  // ==========================================

  public addFormatTextboxFields(): void {

    const viewer = this.pdfViewer as any;

    if (!viewer) {
      return;
    }

    // Number Format Textbox
    const numberField = {
      name: 'NumberField',
      bounds: { X: 146, Y: 200, Width: 200, Height: 24 },
      pageNumber: 1,
      fontSize: 10,
      color: 'black',
      fontFamily: 'Helvetica',
      backgroundColor: '#daeaf7ff',
      borderColor: '#303030',
      alignment: 'Left',
      isReadOnly: false,
      visibility: 'visible',
      isRequired: false,
      isPrint: true,
      tooltip: 'Amount',
      thickness: 1,
      actions: {
        format: {
          script: 'AFNumber_Format(2, 0, 0, 0, "$", true)'
        }
      }
    };

    viewer.formDesignerModule.addFormField('Textbox', numberField);

    // Percentage Format Textbox
    const percentField = {
      name: 'PercentField',
      bounds: { X: 146, Y: 300, Width: 200, Height: 24 },
      pageNumber: 1,
      fontSize: 10,
      color: 'black',
      fontFamily: 'Helvetica',
      backgroundColor: '#daeaf7ff',
      borderColor: '#303030',
      alignment: 'Left',
      isReadOnly: false,
      visibility: 'visible',
      isRequired: false,
      isPrint: true,
      tooltip: 'Percentage field',
      thickness: 1,
      actions: {
        format: {
          script: 'AFPercent_Format(2, 0)'
        }
      }
    };

    viewer.formDesignerModule.addFormField('Textbox', percentField);

    // Special Format Textbox
    const specialField = {
      name: 'SpecialField',
      bounds: { X: 146, Y: 400, Width: 200, Height: 24 },
      pageNumber: 1,
      fontSize: 10,
      color: 'black',
      fontFamily: 'Helvetica',
      backgroundColor: '#daeaf7ff',
      borderColor: '#303030',
      alignment: 'Left',
      isReadOnly: false,
      visibility: 'visible',
      isRequired: false,
      isPrint: true,
      tooltip: 'Special format',
      thickness: 1,
      actions: {
        format: {
          script: 'AFSpecial_Format(0)'
        }
      }
    };

    viewer.formDesignerModule.addFormField('Textbox', specialField);

    // Custom Mask Format Textbox
    const maskField = {
      name: 'MaskField',
      bounds: { X: 146, Y: 500, Width: 200, Height: 24 },
      pageNumber: 1,
      fontSize: 10,
      color: 'black',
      fontFamily: 'Helvetica',
      backgroundColor: '#daeaf7ff',
      borderColor: '#303030',
      alignment: 'Left',
      isReadOnly: false,
      visibility: 'visible',
      isRequired: false,
      isPrint: true,
      tooltip: 'Mask Field',
      thickness: 1,
      actions: {
        keyPressed: {
          script: 'AFSpecial_KeystrokeEx("AAA-9999")'
        }
      }
    };

    viewer.formDesignerModule.addFormField('Textbox', maskField);
  }

  // ==========================================
  // ADD FORMAT DROPDOWN FIELDS
  // ==========================================

  public addFormatDropDownFields(): void {

    const viewer = this.pdfViewer as any;

    if (!viewer) {
      return;
    }

    // Number Format Dropdown
    const numberFormatDropDown = {
      name: 'NumberFormatDropDown',
      bounds: { X: 446, Y: 200, Width: 200, Height: 24 },
      pageNumber: 1,
      fontSize: 10,
      color: 'black',
      fontFamily: 'Helvetica',
      backgroundColor: '#daeaf7ff',
      borderColor: '#303030',
      alignment: 'Left',
      isReadOnly: false,
      visibility: 'visible',
      isRequired: false,
      isPrint: true,
      tooltip: 'Number Format',
      thickness: 1,
      options: [
        { itemName: '1', itemValue: '1' },
        { itemName: '11', itemValue: '11' }
      ],
      actions: {
        format: {
          script: 'AFNumber_Format(2, 0, 0, 0, "", true)'
        },
        keyPressed: {
          script: 'AFNumber_Keystroke(2, 0, 0, 0, "", true)'
        }
      }
    };

    viewer.formDesignerModule.addFormField(
      'DropDown',
      numberFormatDropDown
    );

    // Percentage Format Dropdown
    const percentageFormatDropDown = {
      name: 'PercentageFormatDropDown',
      bounds: { X: 446, Y: 300, Width: 200, Height: 24 },
      pageNumber: 1,
      fontSize: 10,
      color: 'black',
      fontFamily: 'Helvetica',
      backgroundColor: '#daeaf7ff',
      borderColor: '#303030',
      alignment: 'Left',
      isReadOnly: false,
      visibility: 'visible',
      isRequired: false,
      isPrint: true,
      tooltip: 'Percentage Format',
      thickness: 1,
      options: [
        { itemName: '1', itemValue: '1' },
        { itemName: '11', itemValue: '11' }
      ],
      actions: {
        format: {
          script: 'AFPercent_Format(2, 0)'
        },
        keyPressed: {
          script: 'AFPercent_Keystroke(2, 0)'
        }
      }
    };

    viewer.formDesignerModule.addFormField(
      'DropDown',
      percentageFormatDropDown
    );

    // Special Format Dropdown
    const specialFormatDropDown = {
      name: 'SpecialFormatDropDown',
      bounds: { X: 446, Y: 400, Width: 200, Height: 24 },
      pageNumber: 1,
      fontSize: 10,
      color: 'black',
      fontFamily: 'Helvetica',
      backgroundColor: '#daeaf7ff',
      borderColor: '#303030',
      alignment: 'Left',
      isReadOnly: false,
      visibility: 'visible',
      isRequired: false,
      isPrint: true,
      tooltip: 'Special Format',
      thickness: 1,
      options: [
        { itemName: '12345', itemValue: '12345' },
        { itemName: '67890', itemValue: '67890' }
      ],
      actions: {
        format: {
          script: 'AFSpecial_Format(0)'
        }
      }
    };

    viewer.formDesignerModule.addFormField(
      'DropDown',
      specialFormatDropDown
    );

    // Custom Mask Format Dropdown
    const customMaskDropDown = {
      name: 'CustomMaskDropDown',
      bounds: { X: 446, Y: 500, Width: 200, Height: 24 },
      pageNumber: 1,
      fontSize: 10,
      color: 'black',
      fontFamily: 'Helvetica',
      backgroundColor: '#daeaf7ff',
      borderColor: '#303030',
      alignment: 'Left',
      isReadOnly: false,
      visibility: 'visible',
      isRequired: false,
      isPrint: true,
      tooltip: 'Custom Mask Format (AAA-9999)',
      thickness: 1,
      options: [
        { itemName: 'ABC-1234', itemValue: 'ABC-1234' },
        { itemName: 'XYZ-5678', itemValue: 'XYZ-5678' }
      ],
      actions: {
        keyPressed: {
          script: 'AFSpecial_KeystrokeEx("AAA-9999")'
        }
      }
    };

    viewer.formDesignerModule.addFormField(
      'DropDown',
      customMaskDropDown
    );
  }

  // ==========================================
  // ADD CALCULATE TEXTBOX FIELDS
  // ==========================================

  public addCalculateTextboxFields(): void {

    const viewer = this.pdfViewer as any;

    if (!viewer) {
      return;
    }

    // Add Quantity field
    viewer.formDesignerModule.addFormField('Textbox', {
      name: 'Quantity',
      bounds: { X: 146, Y: 700, Width: 200, Height: 24 },
      tooltip: 'Quantity',
      pageNumber: 1
    });

    // Add Price field
    viewer.formDesignerModule.addFormField('Textbox', {
      name: 'Price',
      bounds: { X: 146, Y: 800, Width: 200, Height: 24 },
      tooltip: 'Price',
      pageNumber: 1
    });

    // Add Total field with SUM calculation
    viewer.formDesignerModule.addFormField('Textbox', {
      name: 'Total',
      bounds: { X: 146, Y: 900, Width: 200, Height: 24 },
      pageNumber: 1,
      actions: {
        calculate: {
          script: 'AFSimple_Calculate("SUM", new Array("Quantity", "Price"))'
        }
      }
    });
  }

  // ==========================================
  // ADD CALCULATE DROPDOWN FIELDS
  // ==========================================

  public addCalculateDropDownFields(): void {

    const viewer = this.pdfViewer as any;

    if (!viewer) {
      return;
    }

    // Add Qty field
    viewer.formDesignerModule.addFormField('Textbox', {
      name: 'Qty',
      bounds: { X: 446, Y: 700, Width: 200, Height: 24 },
      tooltip: 'Quantity',
      value: '4',
      pageNumber: 1
    });

    // Add Amount field
    viewer.formDesignerModule.addFormField('Textbox', {
      name: 'Amount',
      bounds: { X: 446, Y: 800, Width: 200, Height: 24 },
      tooltip: 'Amount',
      value: '12.5',
      pageNumber: 1
    });

    // Add Size dropdown with calculation script
    viewer.formDesignerModule.addFormField('DropDown', {
      name: 'Size',
      bounds: { X: 446, Y: 900, Width: 200, Height: 24 },
      pageNumber: 1,
      options: [
        { itemName: 'Small', itemValue: 'S' },
        { itemName: 'Large', itemValue: 'L' }
      ],
      actions: {
        calculate: {
          script:
            'var total = AFMakeNumber(this.getField("Amount").value) * ' +
            'AFMakeNumber(this.getField("Qty").value);\n' +
            'event.value = total > 100 ? "L" : "S";'
        }
      }
    });
  }
}