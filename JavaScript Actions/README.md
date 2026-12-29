# JavaScript Actions Support in PDF Form Fields

The Syncfusion PDF Viewer supports Adobe AcroForm JavaScript **format** and **calculate** actions for text box and drop-down fields. Supported Number, Percentage, Special, and Arbitrary Mask actions format and validate field values. Calculate actions derive values from other form fields using predefined operations, Simplified Field Notation, or supported custom calculation scripts.

Only supported Adobe Form Helper functions are parsed and executed for formatting. Custom calculation scripts run through the viewer's restricted interpreter; arbitrary document JavaScript is not executed.

## Key Features

- Adobe AcroForm format and calculate actions for text box and drop-down fields.
- Typed JavaScript action model with `keyPressed`, `format`, and `calculate` properties.
- Input validation and masking while typing, where supported.
- **Format** tab in Form Designer properties for text box and drop-down fields.
- Validation of new drop-down options against the selected format.
- Formatting of selected drop-down values when focus leaves the field in fill mode.
- **Calculate** tab for configuring text box calculations.
- Predefined calculations, arithmetic expressions, and interpreted custom calculation scripts.
- Import, rendering, editing, and export of supported actions and calculated values.

## Configure Formatting in Form Designer

In Form Designer mode, open a text box's **Textbox Properties** dialog and select the **Format** tab. The tab provides a preview that changes with the chosen settings.

| Type | Behavior |
| --- | --- |
| None | No format action; the field remains a text box. |
| Number | Decimal precision, separators, negative-value style, and optional currency symbol. |
| Percentage | Formats a committed numeric value as a percentage. |
| Date | Converts the text box to a DateTime picker in date mode; this is not a JavaScript format action. |
| Time | Converts the text box to a DateTime picker in time mode; this is not a JavaScript format action. |
| Special | ZIP code, ZIP+4, phone number, Social Security Number, or custom arbitrary mask. |

> **Note:** Selecting **Date** or **Time** converts the text box into a DateTime picker with its own calendar or time-list settings. Other custom format scripts are not currently handled.

### Format drop-down fields

Double-click a drop-down field in Form Designer mode to open **Dropdown Properties**, then select **Format**. Drop-down fields support Number, Percentage, Special, and Arbitrary Mask formats.

- **Option validation:** After a format is selected, new options added in the **Options** tab are checked against it. An invalid option displays a validation pop-up and is not added. For example, `abc` is rejected when a Number format is configured.
- **Fill mode:** When a user selects an option and moves focus out of the field, the selected value is formatted. With `AFNumber_Format(2, 0, 0, 0, "$", true)`, `1234.5` displays as `$1,234.50`.
- **Keystroke actions:** These apply only if the drop-down accepts typed input. Selecting a predefined option may not trigger keystroke validation.

## Supported Format Actions

### Number Format

```javascript
AFNumber_Keystroke(decimals, separator, negative, 0, currency, prepend)
AFNumber_Format(decimals, separator, negative, 0, currency, prepend)
```

| Parameter | Description |
| --- | --- |
| `decimals` | Number of decimal places. |
| `separator` | Numeric separator style. |
| `negative` | Negative number display style. |
| `0` | Reserved; must be `0`. |
| `currency` | Currency symbol or unit; use `""` for none. |
| `prepend` | `true` puts the currency before the value; `false` puts it after. |

**Separator styles**

| Value | Example |
| --- | --- |
| 0 | 1,234.56 |
| 1 | 1234.56 |
| 2 | 1.234,56 |
| 3 | 1234,56 |

**Negative number styles**

| Value | Display |
| --- | --- |
| 0 | -1234.56 (black) |
| 1 | -1234.56 (red) |
| 2 | (1234.56) (black) |
| 3 | (1234.56) (red) |

The **Show parentheses** and **Use red text** options correspond to these negative styles.

```javascript
AFNumber_Format(2, 0, 0, 0, "$", true)
```

Example display: `$1,234.56`.

### Percentage Format

```javascript
AFPercent_Keystroke(decimals, separator)
AFPercent_Format(decimals, separator)
```

- `decimals`: Number of decimal places.
- `separator`: Same separator styles as Number Format.

For `AFPercent_Format(2, 0)`, input `0.5` displays as `50.00%`.

> **Note:** Percentage scaling is applied only once to the committed value. Additional focus and blur operations do not scale it again.

### Special Format

```javascript
AFSpecial_Keystroke(type)
AFSpecial_Format(type)
```

| Type | Format | Example |
| --- | --- | --- |
| 0 | ZIP Code | 12345 |
| 1 | ZIP+4 | 12345-6789 |
| 2 | Phone Number | (123) 456-7890 |
| 3 | Social Security Number | 123-45-6789 |

```javascript
AFSpecial_Format(0) // ZIP Code
AFSpecial_Format(2) // Phone Number
AFSpecial_Format(3) // Social Security Number
```

Phone numbers support both seven-digit (`456-7890`) and ten-digit (`(123) 456-7890`) forms. Existing punctuation is normalized before the mask is reapplied.

### Arbitrary Mask Format

```javascript
AFSpecial_KeystrokeEx("mask")
```

| Token | Description |
| --- | --- |
| `9` | Numeric digit (0-9). |
| `A` | Alphabetic character (A-Z, a-z). |
| `O` | Alphanumeric character. |
| `X` | Any printable character. |

| Script | Input | Display |
| --- | --- | --- |
| `AFSpecial_KeystrokeEx("AAA-9999")` | `ABC1234` | `ABC-1234` |
| `AFSpecial_KeystrokeEx("AA-999-AA")` | `AB123CD` | `AB-123-CD` |

> **Note:** `AFSpecial_KeystrokeEx` has no corresponding format action. The viewer reconstructs the display using the configured mask when rendering.

## Add Form Fields with Format Actions

Inject the `FormFields` and `FormDesigner` modules before using these examples. The following code assumes `viewer` is an initialized PDF Viewer instance.

### Text Box

```javascript
viewer.formDesignerModule.addFormField('Textbox', {
    name: 'Amount',
    bounds: { X: 150, Y: 200, Width: 200, Height: 24 },
    pageNumber: 1,
    actions: {
        keyPressed: { script: 'AFNumber_Keystroke(2, 0, 0, 0, "$", true)' },
        format: { script: 'AFNumber_Format(2, 0, 0, 0, "$", true)' }
    }
});
```

### Drop-down

```javascript
viewer.formDesignerModule.addFormField('DropDown', {
    name: 'NumberFormatDropDown',
    bounds: { X: 150, Y: 250, Width: 200, Height: 24 },
    pageNumber: 1,
    options: [
        { itemName: '1234.5', itemValue: '1234.5' },
        { itemName: '99', itemValue: '99' }
    ],
    actions: {
        keyPressed: { script: 'AFNumber_Keystroke(2, 0, 0, 0, "$", true)' },
        format: { script: 'AFNumber_Format(2, 0, 0, 0, "$", true)' }
    }
});
```

Replace the Number helper scripts with the supported Percentage, Special, or Arbitrary Mask scripts to configure other formats. For an arbitrary mask, use the `keyPressed` action.

## Supported Action Properties

```javascript
actions: {
    keyPressed: { script: '...' },
    format: { script: '...' },
    calculate: { script: '...' }
}
```

| Property | Description |
| --- | --- |
| `keyPressed` | Validates and masks input while typing, where typing is supported. |
| `format` | Formats a committed text box or drop-down value. |
| `calculate` | Computes a text box or drop-down value from other form fields. |

## Calculate Actions

Calculate actions derive the value of a text box or drop-down field from other fields. On load, the viewer reads the PDF calculate action (`/AA /C`), calculation order (`/CO`), and field value (`/V`). These are written back when the PDF is saved.

### Configure Calculations in Form Designer

In Form Designer mode, open a text box's properties and select the **Calculate** tab. Choose a condition and its source fields or expression.

### Predefined Operations

| Operation | Code | Description |
| --- | --- | --- |
| Sum | `SUM` | Adds source-field values. |
| Product | `PRD` | Multiplies source-field values. |
| Average | `AVG` | Calculates their average. |
| Minimum | `MIN` | Returns the smallest value. |
| Maximum | `MAX` | Returns the largest value. |

Example:

```javascript
AFSimple_Calculate("SUM", new Array("Quantity", "Price"))
```

In the **Calculate** tab, select the operation from **Condition** and choose source fields using **Field Pick**.

### Custom Expression

Custom Expression supports field names, parentheses, and the arithmetic operators `+`, `-`, `*`, and `/`.

```text
(Quantity * Price) - Discount
```

### Custom Calculation Script

A custom calculation script sets `event.value`. The viewer interprets supported operations, including:

- `this.getField("name").value` for field access.
- `event.value` for the result.
- Mathematical operations using `Math`.
- Supported string methods, date utilities, and document properties.

```javascript
var quantity = Number(this.getField("Quantity").value);
var price = Number(this.getField("Price").value);
event.value = quantity * price;
```

In the **Calculate** tab, choose **Custom Calculation Script** from **Condition** and enter the code in **Calculation Script**.

> **Note:** Invalid scripts, missing field references, and unsupported operations do not execute. A failing script leaves its field value unchanged without stopping other calculations.

### Add or Update a Calculate Action Programmatically

The example creates source fields and a calculated text box, then changes its calculation using `updateFormField()`.

```javascript
viewer.formDesignerModule.addFormField('Textbox', {
    name: 'Quantity',
    bounds: { X: 146, Y: 200, Width: 200, Height: 24 },
    pageNumber: 1,
    value: '5'
});

viewer.formDesignerModule.addFormField('Textbox', {
    name: 'Price',
    bounds: { X: 146, Y: 250, Width: 200, Height: 24 },
    pageNumber: 1,
    value: '15'
});

viewer.formDesignerModule.addFormField('Textbox', {
    name: 'Total',
    bounds: { X: 146, Y: 300, Width: 200, Height: 24 },
    pageNumber: 1,
    actions: {
        calculate: {
            script: 'AFSimple_Calculate("SUM", new Array("Quantity", "Price"))'
        }
    }
});

var target = viewer.retrieveFormFields().filter(function (field) {
    return field.name === 'Total';
})[0];

if (target) {
    viewer.formDesignerModule.updateFormField(target, {
        actions: {
            calculate: {
                script: 'var quantity = AFMakeNumber(this.getField("Quantity").value);\n' +
                    'var price = AFMakeNumber(this.getField("Price").value);\n' +
                    'event.value = quantity * price;'
            }
        }
    });
}
```

With Quantity `5` and Price `15`, the original Sum action gives `20`, while the updated Product script gives `75` when recalculation runs. This difference helps verify that `updateFormField()` applied the new script. Set `script: ''` to remove a calculation.

### Calculated Drop-down Example

The calculated result must match a drop-down option's `itemValue`.

```javascript
viewer.formDesignerModule.addFormField('DropDown', {
    name: 'Size',
    bounds: { X: 400, Y: 300, Width: 200, Height: 24 },
    pageNumber: 1,
    options: [
        { itemName: 'Small', itemValue: 'S' },
        { itemName: 'Large', itemValue: 'L' }
    ],
    actions: {
        calculate: {
            script: 'var total = AFMakeNumber(this.getField("Quantity").value) * ' +
                'AFMakeNumber(this.getField("Price").value);\n' +
                'event.value = total > 100 ? "L" : "S";'
        }
    }
});
```

For Quantity `5` and Price `15`, the result is `75`, so **Small** is selected. For Quantity `5` and Price `25`, the result is `125`, so **Large** is selected after recalculation.

### Calculation Behavior

- **Dependencies:** Referenced source fields are identified, and calculations run in calculation order. Chained calculations are supported, with recursive execution prevented.
- **Automatic recalculation:** Runs when a text box value is committed, a drop-down selection changes, or a field value is updated programmatically.
- **Calculated drop-downs:** The calculated result is matched against option export values to select the corresponding option.
- **Formatting:** If a calculated field also has a format action, formatting is applied after calculation without changing the underlying calculated value.
- **Field state:** Scripts and values are retained through supported modify, reset, clear, import, and export operations. Form Designer addition, deletion, and undo/redo also account for them.
- **Unrendered pages:** Calculated values are synchronized to fields on pages that have not yet rendered.

## Security Considerations

- Only supported Adobe Form Helper functions are executed for format actions.
- Custom calculation scripts run in the viewer's restricted interpreter, not as arbitrary document JavaScript.
- Unsupported operations and uncontrolled recursion are restricted.
- Other custom scripts are not currently handled.
- Script parameters are parsed and validated before execution.
- Unsupported scripts may be preserved during import/export without being executed.

This provides Acrobat-compatible formatting and supported calculation behavior while restricting arbitrary JavaScript execution.

## See Also

- Form Designer
- Create form fields
- Form field events
- Form validation
