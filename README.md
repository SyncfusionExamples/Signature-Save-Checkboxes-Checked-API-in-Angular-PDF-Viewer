# Save Signature and Save Initial Checkbox Configuration

This Angular sample demonstrates two newly introduced Syncfusion EJ2 PDF Viewer dialog properties that control the **Save Signature** and **Save Initial** checkboxes.

## New API properties

| Property | Default | Description |
| --- | --- | --- |
| `isSaveSignatureChecked` | `false` | Sets whether the checkbox is initially checked. |
| `enableSaveSignature` | `true` | Enables or disables user interaction with the checkbox. |

Set `hideSaveSignature: false` to keep the checkbox visible.

## Supported dialogs

The properties can be configured independently for:

- `signatureFieldSettings.signatureDialogSettings`
- `initialFieldSettings.initialDialogSettings`
- `handWrittenSignatureSettings.signatureDialogSettings`
- `handWrittenSignatureSettings.initialDialogSettings`

They apply to the **Draw**, **Type**, and **Upload** modes. Signature and Initial checkbox states are maintained independently. A checked signature or initial is saved for reuse even when the checkbox is disabled.

## Angular example

Configure the settings when the viewer's `created` event fires.

**Template:**

```html
<ejs-pdfviewer
  #pdfviewer
  id="pdfViewer"
  [documentPath]="documentPath"
  [resourceUrl]="resourcesUrl"
  (created)="onViewerCreated()"
  style="height:640px; display:block">
</ejs-pdfviewer>
```

**Component:**

```typescript
import { Component, ViewChild } from '@angular/core';
import { PdfViewerComponent } from '@syncfusion/ej2-angular-pdfviewer';

// Inside your Angular component class:
@ViewChild('pdfviewer')
public pdfviewer!: PdfViewerComponent;

public onViewerCreated(): void {
  const settings = {
    hideSaveSignature: false,
    isSaveSignatureChecked: true,
    enableSaveSignature: false
  };

  const viewer = this.pdfviewer;
  viewer.signatureFieldSettings.signatureDialogSettings = { ...settings };
  viewer.initialFieldSettings.initialDialogSettings = { ...settings };
  viewer.handWrittenSignatureSettings.signatureDialogSettings = { ...settings };
  viewer.handWrittenSignatureSettings.initialDialogSettings = { ...settings };
}
```

> The example assumes the component already imports `PdfViewerModule`, provides the required PDF Viewer services, and defines `documentPath` and `resourcesUrl`. If your sample also specifies `displayMode`, use the `DisplayMode` enum supported by your installed package rather than a raw numeric literal.

## Expected behavior

1. Open a PDF with signature or initial fields, or use the handwritten signature tool.
2. Open the corresponding Signature or Initial dialog.
3. Verify that **Save Signature** or **Save Initial** is visible, checked, and disabled.
4. Switch between Draw, Type, and Upload and verify the same behavior.
5. Create the signature or initial and confirm it is available for reuse.

## Compatibility note

These properties are newly introduced and require a Syncfusion PDF Viewer build that includes them. Ensure the installed `@syncfusion/ej2-angular-pdfviewer` package and PDF Viewer resource library are compatible. If TypeScript does not recognize the properties, check the installed package's API declarations and version.

## Steps to Run the Angular Sample

1. Clone or download this repository.
2. Open the Angular project folder in Visual Studio Code or your preferred IDE.
3. Open a terminal in the project folder (where `package.json` is located) and install dependencies:

   ```bash
   npm install
   ```

4. Start the Angular application:

   ```bash
   ng serve
   ```

5. Open [http://localhost:4200](http://localhost:4200) in your browser, or use the URL displayed by Angular CLI.
