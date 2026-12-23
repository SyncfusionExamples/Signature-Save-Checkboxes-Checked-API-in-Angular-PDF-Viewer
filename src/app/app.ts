import { Component, ViewChild } from '@angular/core';
import { DisplayMode } from '@syncfusion/ej2-pdfviewer';
import {
  PdfViewerModule,
  PdfViewerComponent,
  LinkAnnotationService,
  BookmarkViewService,
  MagnificationService,
  ThumbnailViewService,
  ToolbarService,
  NavigationService,
  TextSearchService,
  TextSelectionService,
  PrintService,
  FormDesignerService,
  FormFieldsService,
  AnnotationService,
  PageOrganizerService
} from '@syncfusion/ej2-angular-pdfviewer';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [PdfViewerModule],
  providers: [
    LinkAnnotationService, BookmarkViewService, MagnificationService,
    ThumbnailViewService, ToolbarService, NavigationService,
    TextSearchService, TextSelectionService, PrintService,
    FormDesignerService, FormFieldsService, AnnotationService,
    PageOrganizerService
  ],
  template: `
    <ejs-pdfviewer
      #pdfviewer
      id="pdfViewer"
      [documentPath]="documentPath"
      [resourceUrl]="resourcesUrl"
      (created)="onViewerCreated()"
      style="height:640px; display:block">
    </ejs-pdfviewer>
  `
})
export class App {

  @ViewChild('pdfviewer')
  public pdfviewer!: PdfViewerComponent;

  public documentPath: string =
    'https://cdn.syncfusion.com/content/pdf/pdf-succinctly.pdf';

  public resourcesUrl: string =
    'https://cdn.syncfusion.com/ej2/31.2.2/dist/ej2-pdfviewer-lib';

  public onViewerCreated(): void {
    const viewer = this.pdfviewer;

    viewer.signatureFieldSettings.signatureDialogSettings = {
      displayMode: DisplayMode.Draw | DisplayMode.Text | DisplayMode.Upload,
      hideSaveSignature: false,
      isSaveSignatureChecked: true,
      enableSaveSignature: false
    };

    viewer.initialFieldSettings.initialDialogSettings = {
      displayMode: DisplayMode.Draw | DisplayMode.Text | DisplayMode.Upload,
      hideSaveSignature: false,
      isSaveSignatureChecked: true,
      enableSaveSignature: false
    };

    viewer.handWrittenSignatureSettings.signatureDialogSettings = {
      displayMode: DisplayMode.Draw | DisplayMode.Text | DisplayMode.Upload,
      hideSaveSignature: false,
      isSaveSignatureChecked: true,
      enableSaveSignature: false
    };

    viewer.handWrittenSignatureSettings.initialDialogSettings = {
      displayMode: DisplayMode.Draw | DisplayMode.Text | DisplayMode.Upload,
      hideSaveSignature: false,
      isSaveSignatureChecked: true,
      enableSaveSignature: false
    };
  }
}