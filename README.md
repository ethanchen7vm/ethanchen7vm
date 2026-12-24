[![Ethan at VerisMetric · Independent web engineer · RTL, app repair and accessibility](gallery/art/ethan.svg)](https://ethanchen7vm.github.io/ethanchen7vm/)

**[Explore the interactive portfolio ↗](https://ethanchen7vm.github.io/ethanchen7vm/)**　 ·　 [تصفّح المشاريع بالعربية](https://ethanchen7vm.github.io/ethanchen7vm/ar/)　 ·　 [Contact Ethan](mailto:ethan@verismetric.com)

# I’m Ethan, an independent web engineer at VerisMetric.

I work on the points where a web app can lose someone’s progress. A cart empties during a language switch. A retried payment grants credits twice. Focus disappears after a dialog closes.

I like to make each problem reproducible, fix the smallest part that explains it, then check the result in a fresh session. Here are **12 working examples** with source, **88 annotated screenshots** and **138 recorded browser checks**. These are independent studies with synthetic data.

| Start with a question | Try the example | Inspect the implementation |
| --- | --- | --- |
| Will the seats move when I switch languages? | [Theatre seating](https://ethanchen7vm.github.io/ethanchen7vm/rtl-theatre-seating/#compare) | [Map geometry](https://github.com/ethanchen7vm/rtl-theatre-seating/blob/main/web/booking.js#L90-L95) |
| Can a second notification fund an order twice? | [Payment replay](https://ethanchen7vm.github.io/ethanchen7vm/stripe-fulfillment-ledger/#frame-spent) | [Order ledger](https://github.com/ethanchen7vm/stripe-fulfillment-ledger/blob/main/service.mjs#L50-L54) |
| Can I reach the receipt at high zoom? | [400% zoom](https://ethanchen7vm.github.io/ethanchen7vm/low-vision-order-view/#frame-zoom-400) | [Measured viewport](https://github.com/ethanchen7vm/low-vision-order-view/blob/main/evidence/zoom.json) |

## 01　/　Arabic and right-to-left interfaces

Changing a language can reset a React component, clear a quote or put a seat on the wrong side of the room. In these demos, start in English, make a choice and finish in Arabic.

[![Nocturne on desktop and mobile](gallery/art/rtl-theatre-seating.png)](https://ethanchen7vm.github.io/ethanchen7vm/rtl-theatre-seating/)

**Try Nocturne.** Select four adjacent seats. Switch to Arabic. The booking summary moves, but B08 should stay on the same side of the stage. [Open the walkthrough](https://ethanchen7vm.github.io/ethanchen7vm/rtl-theatre-seating/#viewer)

<table>
<tr>
<td width="50%" valign="top"><a href="https://ethanchen7vm.github.io/ethanchen7vm/rtl-shopping-cart/"><img src="gallery/art/rtl-shopping-cart.svg" alt="Najd Tech · Keep the cart through a language switch" width="100%"></a><br><br><strong>01　Najd Tech</strong><br>Switch to Arabic with three items worth SAR 3,437. Remove the watch to recover the starting subtotal.<br><br><a href="https://ethanchen7vm.github.io/ethanchen7vm/rtl-shopping-cart/">Walkthrough</a> · <a href="https://ethanchen7vm.github.io/rtl-shopping-cart/?lang=en">Demo</a> · <a href="https://github.com/ethanchen7vm/rtl-shopping-cart">Code</a> · <a href="https://github.com/ethanchen7vm/rtl-shopping-cart#verification">Tests</a><br></td>
<td width="50%" valign="top"><a href="https://ethanchen7vm.github.io/ethanchen7vm/rtl-invoice-desk/"><img src="gallery/art/rtl-invoice-desk.svg" alt="Invoice Desk · Find the fifth invoice in either language" width="100%"></a><br><br><strong>02　Invoice Desk</strong><br>Create an invoice, change languages and find exactly one row by ID, down to the last decimal.<br><br><a href="https://ethanchen7vm.github.io/ethanchen7vm/rtl-invoice-desk/">Walkthrough</a> · <a href="https://ethanchen7vm.github.io/rtl-invoice-desk/?lang=en">Demo</a> · <a href="https://github.com/ethanchen7vm/rtl-invoice-desk">Code</a> · <a href="https://github.com/ethanchen7vm/rtl-invoice-desk#verification">Tests</a><br></td>
</tr>
<tr>
<td width="50%" valign="top"><a href="https://ethanchen7vm.github.io/ethanchen7vm/nextjs-arabic-rfq/"><img src="gallery/art/nextjs-arabic-rfq.svg" alt="Luma · Carry a quote draft between real URLs" width="100%"></a><br><br><strong>03　Luma</strong><br>Follow a product link, draft a request for 12 units and reload the Arabic quote.<br><br><a href="https://ethanchen7vm.github.io/ethanchen7vm/nextjs-arabic-rfq/">Walkthrough</a> · <a href="https://ethanchen7vm.github.io/nextjs-arabic-rfq/en/products/ln-240/">Demo</a> · <a href="https://github.com/ethanchen7vm/nextjs-arabic-rfq">Code</a> · <a href="https://github.com/ethanchen7vm/nextjs-arabic-rfq#verification">Tests</a><br></td>
<td width="50%" valign="top"><a href="https://ethanchen7vm.github.io/ethanchen7vm/rtl-theatre-seating/"><img src="gallery/art/rtl-theatre-seating.svg" alt="Nocturne · Keep stage left on the same side" width="100%"></a><br><br><strong>04　Nocturne</strong><br>Choose seats B08–B11 without crossing either aisle. The physical map keeps its orientation.<br><br><a href="https://ethanchen7vm.github.io/ethanchen7vm/rtl-theatre-seating/">Walkthrough</a> · <a href="https://ethanchen7vm.github.io/rtl-theatre-seating/?lang=en">Demo</a> · <a href="https://github.com/ethanchen7vm/rtl-theatre-seating">Code</a> · <a href="https://github.com/ethanchen7vm/rtl-theatre-seating#verification">Tests</a><br></td>
</tr>
</table>

[Explore this track](https://ethanchen7vm.github.io/ethanchen7vm/?track=rtl#cases)　 ·　 [الأمثلة بالعربية](https://ethanchen7vm.github.io/ethanchen7vm/ar/?track=rtl#cases)

## 02　/　AI application repair

These examples isolate failures that can survive a polished prototype. The hosted versions simulate each scenario. For the database checks, clone the repository and run the Node.js and SQLite service locally.

[![Export Desk on desktop and mobile](gallery/art/stripe-fulfillment-ledger.png)](https://ethanchen7vm.github.io/ethanchen7vm/stripe-fulfillment-ledger/)

**Try Export Desk.** Deliver a sample payment twice with different event IDs, spend one credit and replay it. The expected balance is 99. [Open the walkthrough](https://ethanchen7vm.github.io/ethanchen7vm/stripe-fulfillment-ledger/#viewer)

<table>
<tr>
<td width="50%" valign="top"><a href="https://ethanchen7vm.github.io/ethanchen7vm/resilient-workspace/"><img src="gallery/art/resilient-workspace.svg" alt="PulseBoard · Recover a save after the connection drops" width="100%"></a><br><br><strong>05　PulseBoard</strong><br>Interrupt a rename, reconnect and check the saved value from a second window.<br><br><a href="https://ethanchen7vm.github.io/ethanchen7vm/resilient-workspace/">Walkthrough</a> · <a href="https://ethanchen7vm.github.io/resilient-workspace/">Simulation</a> · <a href="https://github.com/ethanchen7vm/resilient-workspace">Code</a> · <a href="https://github.com/ethanchen7vm/resilient-workspace#verification">Tests</a><br></td>
<td width="50%" valign="top"><a href="https://ethanchen7vm.github.io/ethanchen7vm/tenant-file-access/"><img src="gallery/art/tenant-file-access.svg" alt="Studio Vault · Recheck access on the next file request" width="100%"></a><br><br><strong>06　Studio Vault</strong><br>Revoke a reviewer who has already seen a file. Check the list and repeat the read locally.<br><br><a href="https://ethanchen7vm.github.io/ethanchen7vm/tenant-file-access/">Walkthrough</a> · <a href="https://ethanchen7vm.github.io/tenant-file-access/">Simulation</a> · <a href="https://github.com/ethanchen7vm/tenant-file-access">Code</a> · <a href="https://github.com/ethanchen7vm/tenant-file-access#verification">Tests</a><br></td>
</tr>
<tr>
<td width="50%" valign="top"><a href="https://ethanchen7vm.github.io/ethanchen7vm/stripe-fulfillment-ledger/"><img src="gallery/art/stripe-fulfillment-ledger.svg" alt="Export Desk · Give each paid order one credit grant" width="100%"></a><br><br><strong>07　Export Desk</strong><br>Replay a paid order, roll back a failed write and inspect the resulting credit ledger.<br><br><a href="https://ethanchen7vm.github.io/ethanchen7vm/stripe-fulfillment-ledger/">Walkthrough</a> · <a href="https://ethanchen7vm.github.io/stripe-fulfillment-ledger/">Simulation</a> · <a href="https://github.com/ethanchen7vm/stripe-fulfillment-ledger">Code</a> · <a href="https://github.com/ethanchen7vm/stripe-fulfillment-ledger#verification">Tests</a><br></td>
<td width="50%" valign="top"><a href="https://ethanchen7vm.github.io/ethanchen7vm/migration-cutover-lab/"><img src="gallery/art/migration-cutover-lab.svg" alt="Release Room · Catch a bad copy before switching traffic" width="100%"></a><br><br><strong>08　Release Room</strong><br>Find a changed file in a copy with the right record count. Switch reads and roll back.<br><br><a href="https://ethanchen7vm.github.io/ethanchen7vm/migration-cutover-lab/">Walkthrough</a> · <a href="https://ethanchen7vm.github.io/migration-cutover-lab/">Simulation</a> · <a href="https://github.com/ethanchen7vm/migration-cutover-lab">Code</a> · <a href="https://github.com/ethanchen7vm/migration-cutover-lab#verification">Tests</a><br></td>
</tr>
</table>

[Explore this track](https://ethanchen7vm.github.io/ethanchen7vm/?track=repair#cases)　 ·　 [الأمثلة بالعربية](https://ethanchen7vm.github.io/ethanchen7vm/ar/?track=repair#cases)

## 03　/　Web accessibility

Follow a task by keyboard, through a failed submission or at 400% page zoom. The tests cover specific interactions and a subset of automated rules. Each repository lists its remaining manual assistive technology checks.

[![Field Notes on desktop and mobile](gallery/art/accessible-form-recovery.png)](https://ethanchen7vm.github.io/ethanchen7vm/accessible-form-recovery/)

**Try Field Notes.** Submit an incomplete registration. Follow each error back to its field using Tab and Enter and keep the valid name intact. [Open the walkthrough](https://ethanchen7vm.github.io/ethanchen7vm/accessible-form-recovery/#viewer)

<table>
<tr>
<td width="50%" valign="top"><a href="https://ethanchen7vm.github.io/ethanchen7vm/accessible-dialog-focus/"><img src="gallery/art/accessible-dialog-focus.svg" alt="Harbor · Return focus to the button that opened the dialog" width="100%"></a><br><br><strong>09　Harbor</strong><br>Open a native dialog and return to the trigger after Escape, Cancel and Save.<br><br><a href="https://ethanchen7vm.github.io/ethanchen7vm/accessible-dialog-focus/">Walkthrough</a> · <a href="https://ethanchen7vm.github.io/accessible-dialog-focus/">Demo</a> · <a href="https://github.com/ethanchen7vm/accessible-dialog-focus">Code</a> · <a href="https://github.com/ethanchen7vm/accessible-dialog-focus#verification">Tests</a><br></td>
<td width="50%" valign="top"><a href="https://ethanchen7vm.github.io/ethanchen7vm/accessible-form-recovery/"><img src="gallery/art/accessible-form-recovery.svg" alt="Field Notes · Guide a reader through two form errors" width="100%"></a><br><br><strong>10　Field Notes</strong><br>Fix two invalid fields by following the summary. Keep the hint and the valid name.<br><br><a href="https://ethanchen7vm.github.io/ethanchen7vm/accessible-form-recovery/">Walkthrough</a> · <a href="https://ethanchen7vm.github.io/accessible-form-recovery/">Demo</a> · <a href="https://github.com/ethanchen7vm/accessible-form-recovery">Code</a> · <a href="https://github.com/ethanchen7vm/accessible-form-recovery#verification">Tests</a><br></td>
</tr>
<tr>
<td width="50%" valign="top"><a href="https://ethanchen7vm.github.io/ethanchen7vm/accessible-upload-status/"><img src="gallery/art/accessible-upload-status.svg" alt="Relay · Retry an upload without moving focus" width="100%"></a><br><br><strong>11　Relay</strong><br>Resume at 60% without stealing focus. Repeat activation and check for a single delivery.<br><br><a href="https://ethanchen7vm.github.io/ethanchen7vm/accessible-upload-status/">Walkthrough</a> · <a href="https://ethanchen7vm.github.io/accessible-upload-status/">Demo</a> · <a href="https://github.com/ethanchen7vm/accessible-upload-status">Code</a> · <a href="https://github.com/ethanchen7vm/accessible-upload-status#verification">Tests</a><br></td>
<td width="50%" valign="top"><a href="https://ethanchen7vm.github.io/ethanchen7vm/low-vision-order-view/"><img src="gallery/art/low-vision-order-view.svg" alt="Parcel · Find the total and receipt at 400% zoom" width="100%"></a><br><br><strong>12　Parcel</strong><br>Reach the total and the receipt in a 316 CSS pixel viewport at 400% zoom.<br><br><a href="https://ethanchen7vm.github.io/ethanchen7vm/low-vision-order-view/">Walkthrough</a> · <a href="https://ethanchen7vm.github.io/low-vision-order-view/">Demo</a> · <a href="https://github.com/ethanchen7vm/low-vision-order-view">Code</a> · <a href="https://github.com/ethanchen7vm/low-vision-order-view#verification">Tests</a><br></td>
</tr>
</table>

[Explore this track](https://ethanchen7vm.github.io/ethanchen7vm/?track=accessibility#cases)　 ·　 [الأمثلة بالعربية](https://ethanchen7vm.github.io/ethanchen7vm/ar/?track=accessibility#cases)

## How to review a project

1. **Try the failure.** Open the comparison or trigger a simulated interruption.
2. **Check one visible outcome.** Look for a preserved value, a reversed change or the next keyboard target.
3. **Follow the code.** The walkthrough links to the implementation lines and the test that exercises them. Use Node.js 24 to reproduce the project tests.

The [portfolio viewer](gallery/README.md) is also open for inspection. It uses static HTML, responsive CSS and JavaScript, with English and Arabic pages for each example.

## Work with me

Send a public URL, the action that fails and what you expected to happen. Please leave out credentials, private records and customer data.

[ethan@verismetric.com](mailto:ethan@verismetric.com)　 ·　 [All 12 studies](https://ethanchen7vm.github.io/ethanchen7vm/)　 ·　 [All repositories](https://github.com/ethanchen7vm?tab=repositories)
