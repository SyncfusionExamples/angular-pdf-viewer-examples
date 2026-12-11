import { Component, ViewChild } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import {
  PdfViewerComponent,
  PdfViewerModule,
  LayerViewService,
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
  Layer,
  LayerGroup,
  LayerNode,
  LayerPrintState,
  FreeTextSettings
} from '@syncfusion/ej2-angular-pdfviewer';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [CommonModule, FormsModule, PdfViewerModule],
  providers: [
    LayerViewService,
    LinkAnnotationService,
    BookmarkViewService,
    MagnificationService,
    ThumbnailViewService,
    ToolbarService,
    NavigationService,
    TextSearchService,
    TextSelectionService,
    PrintService,
    AnnotationService
  ],
  styles: [`
    .demo {
      font-family: Inter, Arial, sans-serif;
      background: #f3f6fb;
      min-height: 100vh;
      color: #243247;
    }
    .header {
      background: #fff;
      padding: 20px 26px;
      border-bottom: 1px solid #e2e8f0;
    }
    .header h2 { margin: 0 0 6px; font-size: 23px; }
    .header p { margin: 0; color: #64748b; font-size: 13px; }
    .layout {
      display: grid;
      grid-template-columns: 340px minmax(0, 1fr);
      gap: 16px;
      padding: 16px;
    }
    .sidebar { display: flex; flex-direction: column; gap: 14px; }
    .card, .viewer-card {
      background: white;
      border: 1px solid #e2e8f0;
      border-radius: 12px;
      overflow: hidden;
    }
    .card { padding: 16px; }
    .card h3 { margin: 0 0 13px; font-size: 15px; }
    .hint { font-size: 12px; color: #64748b; line-height: 1.5; }
    .field { margin-bottom: 12px; }
    .field label {
      display: block;
      font-size: 12px;
      font-weight: 600;
      margin-bottom: 6px;
    }
    input[type=text], select {
      box-sizing: border-box;
      width: 100%;
      padding: 9px 10px;
      border: 1px solid #cbd5e1;
      border-radius: 6px;
      background: #fff;
      color: #243247;
    }
    .buttons { display: grid; grid-template-columns: 1fr 1fr; gap: 8px; }
    button {
      border: 1px solid #cbd5e1;
      border-radius: 6px;
      background: white;
      color: #334155;
      padding: 9px 10px;
      cursor: pointer;
      font-weight: 600;
      font-size: 12px;
    }
    button:hover:not(:disabled) { background: #eff6ff; }
    button:disabled { opacity: .45; cursor: not-allowed; }
    .primary { background: #2563eb; border-color: #2563eb; color: white; }
    .primary:hover:not(:disabled) { background: #1d4ed8; }
    .danger { color: #b91c1c; }
    .full { width: 100%; margin-top: 8px; }
    .layer-list {
      max-height: 220px;
      overflow-y: auto;
      border: 1px solid #e2e8f0;
      border-radius: 7px;
      margin-bottom: 12px;
    }
    .layer-row {
      display: flex;
      align-items: center;
      gap: 9px;
      padding: 10px;
      border-bottom: 1px solid #f1f5f9;
      cursor: pointer;
      font-size: 13px;
    }
    .layer-row:last-child { border-bottom: none; }
    .layer-row.active { background: #dbeafe; }
    .layer-name { flex: 1; overflow-wrap: anywhere; }
    .badge { font-size: 10px; color: #64748b; }
    .check { display: flex; align-items: center; gap: 8px; font-size: 13px; }
    .check input { width: 16px; height: 16px; }
    .viewer-card { min-width: 0; }
    .viewer-heading {
      display: flex;
      align-items: center;
      justify-content: space-between;
      padding: 13px 16px;
      border-bottom: 1px solid #e2e8f0;
      gap: 10px;
    }
    .viewer-heading strong { font-size: 14px; }
    .viewer-heading span { font-size: 12px; color: #64748b; }
    .events {
      max-height: 130px;
      overflow-y: auto;
      background: #0f172a;
      color: #cbd5e1;
      padding: 12px;
      font: 11px/1.7 Consolas, monospace;
      border-radius: 6px;
    }
    .event { border-bottom: 1px solid #334155; padding: 3px 0; }
    .status { margin-top: 10px; font-size: 12px; color: #2563eb; }
    @media(max-width: 900px) {
      .layout { grid-template-columns: 1fr; }
    }
  `],
  template: `
    <div class="demo">
      <header class="header">
        <h2>PDF Layer Management</h2>
        <p>Explore optional content groups, visibility, properties,
          annotations, and print behavior.</p>
      </header>

      <main class="layout">
        <aside class="sidebar">

          <section class="card">
            <h3>Document Layers</h3>
            <div class="layer-list">
              <div *ngFor="let item of layers; let i = index"
                   class="layer-row"
                   [class.active]="selectedIndex === i"
                   (click)="selectLayer(i)">
                <input type="checkbox"
                       *ngIf="isLayer(item)"
                       [checked]="asLayer(item).isVisible"
                       [disabled]="asLayer(item).isLocked"
                       (click)="$event.stopPropagation()"
                       (change)="toggleVisibility(item, $event)"
                       aria-label="Toggle layer visibility">
                <span *ngIf="!isLayer(item)">📁</span>
                <span class="layer-name">{{ item.name }}</span>
                <span class="badge">{{ isLayer(item) ? 'Layer' : 'Group' }}</span>
              </div>
              <div class="hint" style="padding:12px" *ngIf="!layers.length">
                No layers found. Load a PDF containing optional content groups.
              </div>
            </div>
            <button class="full" (click)="refreshLayers()">Refresh Layers</button>
          </section>

          <section class="card">
            <h3>Create Layers</h3>
            <div class="field">
              <label>New layer or group name</label>
              <input type="text" [(ngModel)]="newName"
                     placeholder="Enter a name">
            </div>
            <div class="buttons">
              <button class="primary" (click)="addLayer()">+ Add Layer</button>
              <button (click)="addGroup()">+ Add Group</button>
            </div>
            <p class="hint">New items are added under the selected layer or group.</p>
          </section>

          <section class="card">
            <h3>Selected Layer Properties</h3>
            <div class="field">
              <label>Layer name</label>
              <input type="text" [(ngModel)]="editName"
                     [disabled]="!selectedNode">
            </div>
            <div class="field check">
              <input type="checkbox" [(ngModel)]="editVisible"
                     [disabled]="!selectedLayer">
              <label>Visible</label>
            </div>
            <div class="field check">
              <input type="checkbox" [(ngModel)]="editLocked"
                     [disabled]="!selectedLayer">
              <label>Locked</label>
            </div>
            <div class="field">
              <label>Print behavior</label>
              <select [(ngModel)]="editPrintState"
                      [disabled]="!selectedLayer">
                <option [ngValue]="printStates.AlwaysPrint">Always Print</option>
                <option [ngValue]="printStates.NeverPrint">Never Print</option>
                <option [ngValue]="printStates.PrintWhenVisible">
                  Print When Visible
                </option>
              </select>
            </div>
            <button class="primary full" [disabled]="!selectedLayer"
                    (click)="applyProperties()">Apply Properties</button>
          </section>

          <section class="card">
            <h3>Layer Operations</h3>
            <div class="buttons">
              <button (click)="moveToTop()" [disabled]="!selectedLayer">
                Move to Top
              </button>
              <button (click)="removeSelected(false)"
                      [disabled]="!selectedNode">Remove Layer</button>
              <button class="danger" (click)="removeSelected(true)"
                      [disabled]="!selectedNode">Remove + Content</button>
              <button class="danger" (click)="clearLayers()"
                      [disabled]="!layers.length">Clear All</button>
            </div>
          </section>

          <section class="card">
            <h3>Annotation & Export</h3>
            <button class="primary full" (click)="addFreeText()"
                    [disabled]="!selectedLayer">
              Add FreeText to Selected Layer
            </button>
            <button class="full" (click)="downloadPdf()">Download PDF</button>
          </section>

          <section class="card">
            <h3>Layer Events</h3>
            <div class="events" aria-live="polite">
              <div class="event" *ngFor="let event of events">{{ event }}</div>
              <div *ngIf="!events.length">Waiting for layer events...</div>
            </div>
            <button class="full" (click)="events = []">Clear Event Log</button>
            <div class="status">{{ status }}</div>
          </section>

        </aside>

        <section class="viewer-card">
          <div class="viewer-heading">
            <strong>PDF Viewer</strong>
            <span>Standalone Mode · Layer Support Enabled</span>
          </div>
          <ejs-pdfviewer
            #pdfviewer
            id="pdfViewer"
            [documentPath]="document"
            [resourceUrl]="resource"
            [enableLayerView]="true"
            (documentLoad)="refreshLayers()"
            (layerAdded)="onLayerAdded($event)"
            (layerRemoved)="onLayerRemoved($event)"
            (layerMoved)="onLayerMoved($event)"
            (layerVisibilityChanging)="onLayerVisibilityChanging($event)"
            (layerVisibilityChanged)="onLayerVisibilityChanged($event)"
            (layerPropertyChanged)="onLayerPropertyChanged($event)"
            style="display:block;height:780px">
          </ejs-pdfviewer>
        </section>
      </main>
    </div>
  `
})
export class PDFViewerComponent {
  @ViewChild('pdfviewer') viewer?: PdfViewerComponent;

  document = window.location.origin + '/layered-document.pdf';
  resource = 'https://cdn.syncfusion.com/ej2/35.2.17/dist/ej2-pdfviewer-lib';

  layers: LayerNode[] = [];
  selectedIndex = -1;
  selectedNode?: LayerNode;
  selectedLayer?: Layer;

  newName = 'Demo Notes';
  editName = '';
  editVisible = true;
  editLocked = false;
  editPrintState: LayerPrintState = LayerPrintState.AlwaysPrint;
  printStates = LayerPrintState;

  events: string[] = [];
  status = 'Load a layered PDF to begin.';

  get module() {
    return this.viewer?.layerViewModule;
  }

  isLayer(node: LayerNode): boolean {
    return 'isVisible' in node;
  }

  asLayer(node: LayerNode): Layer {
    return node as Layer;
  }

  refreshLayers(): void {
    this.layers = [...(this.module?.layerCollection || [])];
    if (this.selectedIndex >= this.layers.length) {
      this.selectedIndex = -1;
    }
    if (this.selectedIndex >= 0) {
      this.selectLayer(this.selectedIndex);
    } else {
      this.selectedNode = undefined;
      this.selectedLayer = undefined;
    }
    this.status = `${this.layers.length} top-level layer nodes available.`;
  }

  selectLayer(index: number): void {
    this.selectedIndex = index;
    this.selectedNode = this.layers[index];
    this.selectedLayer = this.selectedNode && this.isLayer(this.selectedNode)
      ? this.asLayer(this.selectedNode) : undefined;

    this.editName = this.selectedNode?.name || '';
    this.editVisible = this.selectedLayer?.isVisible ?? true;
    this.editLocked = this.selectedLayer?.isLocked ?? false;
    this.editPrintState =
      this.selectedLayer?.printState ?? LayerPrintState.AlwaysPrint;
  }

  addLayer(): void {
    const parent = this.selectedNode as Layer | LayerGroup;
    if (!parent || !this.newName.trim()) {
      this.status = 'Select a parent and enter a valid name.';
      return;
    }
    this.module?.addLayer(parent, this.newName.trim(), true);
    this.refreshLayers();
  }

  addGroup(): void {
    const parent = this.selectedNode as Layer | LayerGroup;
    if (!parent || !this.newName.trim()) {
      this.status = 'Select a parent and enter a valid name.';
      return;
    }
    this.module?.addGroup(parent, this.newName.trim());
    this.refreshLayers();
  }

  toggleVisibility(node: LayerNode, event: Event): void {
    const layer = node as Layer;
    layer.isVisible = (event.target as HTMLInputElement).checked;
    this.module?.edit(layer);
    this.refreshLayers();
  }

  applyProperties(): void {
    if (!this.selectedLayer || !this.editName.trim()) return;

    this.selectedLayer.name = this.editName.trim();
    this.selectedLayer.isVisible = this.editVisible;
    this.selectedLayer.isLocked = this.editLocked;
    this.selectedLayer.printState = this.editPrintState;
    this.module?.edit(this.selectedLayer);
    this.refreshLayers();
  }

  moveToTop(): void {
    if (!this.selectedLayer) return;
    this.module?.move(this.selectedLayer, 0);
    this.refreshLayers();
  }

  removeSelected(removeContent: boolean): void {
    if (!this.selectedNode) return;
    this.module?.remove(this.selectedNode as Layer, removeContent);
    this.selectedIndex = -1;
    this.refreshLayers();
  }

  clearLayers(): void {
    if (!window.confirm('Remove all layers from this document?')) return;
    this.module?.clear();
    this.selectedIndex = -1;
    this.refreshLayers();
  }

  addFreeText(): void {
    if (!this.viewer || !this.selectedLayer) return;

    this.viewer.annotation.addAnnotation('FreeText', {
      offset: { x: 100, y: 100 },
      width: 230,
      height: 60,
      pageNumber: 0,
      defaultText: 'Layer-based FreeText annotation',
      layer: this.selectedLayer
    } as FreeTextSettings);

    this.log('FreeText added to ' + this.selectedLayer.name);
  }

  downloadPdf(): void {
    this.viewer?.download();
  }

  log(message: string): void {
    this.events.unshift(
      `${new Date().toLocaleTimeString()} | ${message}`
    );
    this.events = this.events.slice(0, 30);
  }

  onLayerAdded(args: any): void {
    this.log('Added: ' + args.layer?.name);
    this.refreshLayers();
  }

  onLayerRemoved(args: any): void {
    this.log('Removed: ' + args.layer?.name);
    this.refreshLayers();
  }

  onLayerMoved(args: any): void {
    this.log(`Moved: ${args.layer?.name} to index ${args.targetIndex}`);
    this.refreshLayers();
  }

  onLayerVisibilityChanging(args: any): void {
    if (args.layer?.isLocked) {
      args.cancel = true;
      this.log('Visibility blocked for locked layer: ' + args.layer.name);
    }
  }

  onLayerVisibilityChanged(args: any): void {
    this.log(`Visibility: ${args.layer?.name} = ${args.isVisible}`);
    this.refreshLayers();
  }

  onLayerPropertyChanged(args: any): void {
    this.log('Properties changed: ' + args.layer?.name);
    this.refreshLayers();
  }
}