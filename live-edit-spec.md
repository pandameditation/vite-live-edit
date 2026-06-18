# HTML Live Edit - Minimal WYSIWYG Specification

## Goal
Provide a tiny client-side script that can be dropped into any generated HTML file to enable simple in-browser WYSIWYG editing. The user clicks **Edit**, changes content directly on the page, then clicks **Save** to persist the updated HTML.

## Product Scope
- Works on plain HTML files with no framework requirement.
- Prioritizes easy visual editing over source-code editing.
- Keeps setup minimal: one JS file, plus optional server support for cross-browser save.
- Must support modern Chrome and Firefox for editing.

## Non-Goals
- Not a full CMS.
- Not a structured block editor.
- Not responsible for editing complex JS/CSS behavior.
- Not guaranteed to safely round-trip hand-edited formatting/indentation in the original HTML source.

## User Experience
1. Page loads with a small floating **Edit** button.
2. Clicking **Edit** enables editing mode:
   - page shows a clear active state,
   - a **Save** button appears,
   - a **Cancel** button appears,
   - editable elements gain `contenteditable="true"`.
3. User edits content directly in the rendered page and may also use browser DevTools while edit mode is active.
4. Clicking **Save** writes the updated full HTML back using the best available persistence method.
5. On failure, show a visible error message and preserve the edited DOM in the page.

## Supported Save Modes
Save modes must be attempted in this order:

1. **File System Access API** (`showOpenFilePicker` / persisted file handle)
   - Primary path for modern Chromium browsers.
   - Lets the user write back to the original local HTML file after explicit permission.
   - If no file handle is stored yet, user must choose the current HTML file once.

2. **Same-origin HTTP save**
   - For pages served over HTTP(S).
   - Client sends `OPTIONS` to the current page URL.
   - If response includes a `dav` header, enable **Save to Server** behavior.
   - Saving uses `PUT` to the same URL with the full updated HTML as the request body.
   - This is the Firefox-compatible persistent save path.

3. **Download fallback**
   - If neither direct file write nor server save is available, download the updated HTML as a file.
   - This is required as the final fallback for unsupported environments.

## Browser Support
- **Chrome / Edge (modern):** full editing + local file overwrite via File System Access API.
- **Firefox (modern):** full editing, but no direct local overwrite; requires server `PUT` or download fallback.
- The editor must detect capabilities instead of assuming them.

## Editable Surface
Default editable targets:
- `h1-h6`, `p`, `span`, `div`, `li`, `td`, `th`, `blockquote`, `figcaption`, `a`

Must never become editable:
- `html`, `head`, `script`, `style`, `link`, `meta`, `title`, editor toolbar nodes

Optional:
- `img` alt text and link href editing are out of scope for v1 unless implemented with explicit UI.

## DOM and Serialization Rules
- The editor UI must be injected at runtime and marked with something like `data-live-edit-ignore`.
- On save, serialize from a **cloned document**, not the live DOM directly.
- Before serialization, remove:
  - toolbar and status UI,
  - helper classes,
  - helper data attributes,
  - `contenteditable`,
  - temporary selection markers.
- Preserve `<!DOCTYPE html>` explicitly.
- Save the **entire HTML document**, not a fragment.
- Do not use regex-based HTML rewriting.
- Accept that browser serialization may normalize attribute order and whitespace.

## Architecture
### Client script
One embeddable JS file responsible for:
- capability detection,
- toolbar rendering,
- edit mode toggling,
- dirty-state tracking,
- save/cancel actions,
- user messaging.

### Optional server contract
Needed only for same-origin persistent save:
- `OPTIONS <page-url>` returns status `200` or `204` and header `dav: 1`
- `PUT <page-url>` accepts full HTML body and overwrites the served file
- server returns success or a readable error body

## State Model
Minimum internal state:
- `isEditing`
- `isDirty`
- `saveMode` (`file-system` | `server-put` | `download`)
- `fileHandle` (if granted by browser)
- `originalHtml` or a restore snapshot for cancel behavior

## Necessary Work
1. Build the injected toolbar and status messaging.
2. Implement edit mode enable/disable.
3. Implement dirty tracking from `input`, `beforeinput`, and DOM mutations.
4. Implement HTML cleanup + full-document serialization.
5. Implement save adapters:
   - File System Access API adapter
   - same-origin `OPTIONS`/`PUT` adapter
   - download adapter
6. Implement cancel/reset behavior.
7. Add a tiny demo HTML file and a minimal PUT-capable test server.
8. Test on modern Chrome and Firefox.

## Acceptance Criteria
- A single script can be added to any HTML file.
- User can visually edit page text without touching source code.
- Chrome can save back to the original local file after permission is granted.
- Firefox can save when served from a compatible same-origin server.
- Fallback download always works.
- Saved HTML does not contain the editor UI or editing helper attributes.
