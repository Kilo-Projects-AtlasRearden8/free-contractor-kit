# Free Contractor Kit

Fillable, printable paperwork for independent contractors &mdash; no account, no cost, no login required.

Open any page in your browser, fill in the fields, and print. Works offline once saved to your computer.

## Who this is for

Independent contractors and sole proprietors who do hands-on trade work &mdash; electricians, plumbers, freelancers, and anyone who used to photocopy handwritten invoices and estimates by hand. This kit replaces that hassle with clean, fillable forms you can complete in your browser and print or save as PDF.

## What's inside

| File | What it is |
| --- | --- |
| `estimate.html` | Contractor estimate with scope-of-work table and totals |
| `invoice.html` | Invoice with itemized work performed and payment terms |
| `w9-checklist.html` | Checklist for completing IRS Form W-9 safely |
| `insurance-cert-tracker.html` | Tracker for your policies and subcontractor certificates |
| `lien-waiver.html` | Lien waiver basics and sample waiver record |

Every page includes an education-only disclaimer: these documents are not legal, tax, or accounting advice. Consult a qualified professional before using them for your business.

## Usage

Copy and paste these commands in the folder where you saved the kit:

```bash
# 1. Open the kit folder
cd free-contractor-kit

# 2. Open any document in your browser
open estimate.html
# (on Linux: xdg-open estimate.html)
# (on Windows: start estimate.html)

# 3. Fill in the fields, then print or save as PDF
# Press Ctrl+P (or Cmd+P) and choose "Save as PDF" if you do not have a printer

# 4. Run the offline tests
npm test
```

No installation is required. The pages are plain HTML with embedded CSS and work entirely offline. Run `npm test` to verify the kit files are complete and well-formed.

## Credit

Created and published by **Asdale Dynamics, LLC** (Indiana, formed October 2026).
Copyright (c) 2026 Asdale Dynamics, LLC. Licensed under the MIT License &mdash; see `LICENSE`.

Dylan Asdale is a registered nurse turned AI author and founder of Asdale Dynamics, LLC. His book *The Massive AI Manual* and hub site dylanasdale.github.io explain AI "like a friend would": plain English, step by step, never condescending.
