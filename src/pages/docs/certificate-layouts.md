---
title: Creating Certificate Layouts
description: Design, preview, and publish certificate layouts with the visual editor to control where every element sits on the certificates your organization issues.
---

A certificate layout controls the design of the certificates your organization issues. The layout decides where the student name sits, how large the course title prints, whether a second signature appears, and what shows in the fine print. Certificate templates hold the content—the logo, signatures, class details, and notes—while the layout positions all of it on the page.

Layouts are built and edited from the **Classes** menu by choosing **Certificates**, then **Manage Layouts**. This is an organization-level tool available to organization admins. If you do not see the **Manage Layouts** button, contact support@prodigyems.com to request access.

{% callout type="warning" title="Certificate Layouts is in Beta" %}
The visual layout editor is marked Beta in the platform. Published layouts are used on real certificates, and you can design and publish them yourself without waiting on Prodigy, while the interface continues to improve. If you would like help designing a layout, reach out to support@prodigyems.com.
{% /callout %}

## Getting to Manage Layouts

Certificate layouts are managed at the **Organization** level, so make sure you are in **Organization View** (not a department view) before opening Certificates:

1. In the top header bar next to the **Prodigy** logo, click your organization/department name to open the switcher.
2. In the **left column** under **Select Organization**, click your organization's name. The badge in the top bar will show **Organization View – Admin**.
3. Open the **Classes** menu and choose **Certificates**.

You will land on the **Organization Certificates** page listing every certificate template your organization has built. **Manage Layouts** sits in the top right, next to **Create New Template**. (If you are an Organization Admin and open `https://frontend.prodigyems.com/org/certificate-layouts` directly, Prodigy automatically switches you into Organization View.)

{%figure src="/images/organization-certificates.png" alt="Organization Certificates page with the Manage Layouts button" /%}

The **Certificate Layouts** page lists your organization's layouts with their name, status (**Draft**, **Published**, and **In use** when one or more certificate templates point to the layout), and the dates they were created and updated. Click any row to open a layout for editing, or choose **Create New Layout** to start a new one.

{%figure src="/images/certificate-layouts-list.png" alt="Certificate Layouts list showing layout name, status, and dates" /%}

Layouts that are marked **In use** cannot be deleted or unpublished until no certificate templates use them.

## Building a Layout

The layout editor has four parts: the layout details and starting template, the background image, the visual **Layout canvas**, and the server-rendered **Preview**.

### Layout Name, Description, and Starting from an Existing Layout

- **Layout Name** is how the layout appears in the layout list and in the **Certificate Layout** dropdown when you build a certificate template. Name it for what makes the design distinct rather than for a single course.
- **Description** is optional and is a good place to note what sets this layout apart from your others.
- **Fill form using existing layout** loads an existing Prodigy system layout or one of your organization's layouts into the editor. This is the fastest way to start, because you can adjust a working layout instead of building every section from scratch.

### Background Image

The **Background Image** is optional. If you do not upload one, the Prodigy default background is used.

Uploads must be `.jpeg`, `.jpg`, or `.png`, under **10 MiB**, and at least **3300 × 2550 pixels** so certificates print sharply. The certificate page matches the image size—3300 × 2550 pixels at 300 DPI produces the standard 11 × 8.5 inch landscape certificate. Smaller images are refused at upload.

{% callout type="warning" title="Design elements belong in the background" %}
Borders, decorative frames, watermarks, seals, and color blocks are all part of the background image. Layout sections position text and template images (logo and signatures) only, so anything decorative has to be baked into the background file you upload here.
{% /callout %}

#### Creating a Background with AI

Click **Create your own background with AI** under the background uploader to open the AI background helper:

1. Download the Prodigy default background image.
2. Describe the visual changes you want (for example, changing the theme color or border style).
3. Copy the generated prompt and paste it, together with the downloaded background, into an AI image tool such as ChatGPT or Gemini.
4. Upload the resulting image in the **Background Image** field.

Not every AI tool returns the full resolution requested in the prompt—some free tiers output images around 1000 pixels wide, which are too small to upload. Make sure the final image is at least **3300 × 2550 pixels** before uploading.

{%figure src="/images/certificate-layout-ai-background.png" alt="Create a background with AI modal showing download button, change description field, and generated AI prompt" /%}

### Layout Canvas

The **Layout canvas** is a visual editor where each certificate element lives inside a positioned section box on the page:

- **Move and resize:** Drag any section box to move it on the page, and drag its square corner or edge handles to resize it.
- **Show section names:** Toggle section name tags on or off so you can read the text underneath them.
- **Add Section:** Click **Add Section** to place a new region on the page.

{%figure src="/images/certificate-layout-canvas.png" alt="Visual Layout canvas editor showing positioned certificate sections with resize handles and the Certificate preview controls below" /%}

Click a section to open the **Edit Section** editor, where you can configure its type, exact position, alignment, paint order, and content items:

- **Section type:** Choose **Logo**, **First signature**, **Second signature**, or **Other**.
  - **Logo** prints the organization logo from the certificate template. Every layout must include a Logo section so certificates can be saved and generated.
  - **First signature** and **Second signature** each include their required signature image; omit a signature section if your certificates do not use it.
  - **Other** holds text items and label-value blocks only (no image).
- **Position and size:** Fine-tune **Top**, **Left**, **Width**, and **Height** as percentages of the page, or use the **Move section to** quick-alignment buttons to snap a section to an edge or center it horizontally or vertically.
- **Content alignment & paint order:** Set horizontal (**Left**, **Center**, **Right**) and vertical (**Top**, **Center**, **Bottom**) alignment for everything inside the section, and adjust **Paint order** (**Bring forward**, **Send backward**, **Bring to front**, **Send to back**) if sections overlap.
- **Content items:** Add **Text** items or **Label-value block** items (used for `classDetails` or `notes`), and drag to reorder them.
  - For **Text** items, enter plain text and click **Insert variable** to insert dynamic fields as tags. Configure **Font size (pt)**, **Font weight** (Normal or Bold), **Max lines**, **Line height**, **Vertical alignment**, **Text color**, and optional **Borders** (for example, a bottom border to underline a student name or draw a signature line).
  - For **Image** items (on Logo and signature sections), adjust **Max width** and **Max height** (as a percentage of the section, or by dragging the striped limit box in the section preview) and margins. Images keep their proportions and are never stretched past their own size.

{%figure src="/images/certificate-layout-section-editor.png" alt="Edit Section modal showing content alignment controls, live section preview, and text content items" /%}

{% callout title="Leave yourself margins" %}
Keep at least 2 to 3 percent clear on all four sides so nothing is trimmed when a learner prints the certificate, and avoid overlapping sections unless you intend to layer them. Use the **Preview** panel with section outlines turned on to check both at a glance.
{% /callout %}

{% callout title="Fonts are set by the renderer" %}
The layout editor controls font size, weight, and color, but not the font family. The typeface comes from the certificate rendering system.
{% /callout %}

#### Available Variables

Use **Insert variable** inside a text item (or click **Show available variables**) to insert dynamic fields that are filled in when a certificate is generated:

- **Student Name** (`studentNameValue`) - The learner's full name
- **State License** (`studentStateLicense`) - State license number (if applicable)
- **National License** (`studentNationalLicense`) - National registry number (if applicable)
- **Class Name** (`classLongName`) - Full course name
- **Completion Date** (`completionDate`) - Date the course was completed
- **Class Details** (`classDetails`) - Label-and-value block of class details from the certificate template
- **Organization Logo** (`logoImageUrl`) - Logo image (included automatically in the **Logo** section type)
- **First Signature Image** (`firstSignatureImageUrl`) - First signature image (included automatically in the **First signature** section type)
- **First Signee Name** (`firstSignatureName`) - First signer's name and title
- **Second Signature Image** (`secondSignatureImageUrl`) - Second signature image (included automatically in the **Second signature** section type)
- **Second Signee Name** (`secondSignatureName`) - Second signer's name and title
- **Notes** (`notes`) - Fine print or disclaimers from the certificate template

You do not have to use all of them. For example, if your organization does not print license numbers or a second signature, simply leave those sections out.

### Preview

The **Preview** panel at the bottom of the page renders a real PDF using the same engine that generates learner certificates.

- **Sample data from template:** Pick one of your organization's certificate templates to preview the layout with your real logo, signatures, and notes instead of placeholders.
- **Show section outlines:** Check this box (and pick an **Outline color**) to draw every section's boundary on the preview PDF so you can verify spacing and check for overlaps. Section outlines are never printed on real certificates.
- **Refresh:** Click **Refresh** whenever the preview is marked outdated to render your latest canvas and background changes.

## Saving, Publishing, and Editing Live Layouts

The buttons in the top-right header control your layout's publish status—you do not need to contact Prodigy support to publish:

- **Save as Draft:** Saves your work without making the layout available on certificate templates.
- **Save & Publish:** Renders a full-size confirmation preview of the PDF as it will print, then publishes the layout so it immediately appears in the **Certificate Layout** dropdown on your certificate templates.
- **Save (on a published layout):** Opens a confirmation preview before updating the live layout.
- **Unpublish / Delete:** You can unpublish or delete a layout at any time as long as no certificate templates are currently using it.

{% callout type="warning" title="Certificates are generated at download time" %}
Prodigy renders certificates dynamically whenever a learner downloads them rather than freezing a copy at completion. Saving changes to a published layout that is in use—or switching a template to a different layout—immediately updates certificates for every class using that template, including classes learners already completed.
{% /callout %}

## Using a Layout on a Certificate

A layout does nothing until a certificate template points at it. Open the **Classes** menu, choose **Certificates**, and click the pencil icon on the template you want to update (or click **Create New Template**). Select your published layout in the **Certificate Layout** dropdown below the signature fields.

{%figure src="/images/certificate-template-layout.png" alt="Certificate template edit page showing the Certificate Layout dropdown" /%}

Two fields directly below the dropdown feed content into the layout: **Class Details Template** builds the label-and-value block (**Import default** fills it with class type, credit hours, CAPCE number, and category; leaving it empty uses the default), and **Notes** holds the fine print. The rest of the template form, including logos, signatures, and department access, is covered in [Creating Certificate Templates](/docs/certificate-templates).

## Suggested Workflow

1. Click **Create New Layout** and select a starting design in **Fill form using existing layout** so you begin from a working layout instead of a blank page.
2. Upload a custom background (at least 3300 × 2550 px) or generate one with **Create your own background with AI**, or keep the Prodigy default background.
3. Drag, resize, add, or remove sections on the **Layout canvas** to match your design (for example, removing license or second-signature sections you do not need).
4. In the **Preview** panel, pick one of your real certificate templates under **Sample data from template**, turn on **Show section outlines**, and click **Refresh** to verify alignment and margins.
5. Click **Save as Draft** while iterating, and click **Save & Publish** once the preview looks right.
6. Attach the published layout to a certificate template under **Classes → Certificates**.
