# Finance Application Design Guidelines

## Design Approach
**Design System**: Modern SaaS Financial Interface inspired by Stripe Dashboard, QuickBooks, and Linear's precision. Focus on clarity, professional aesthetics, and efficient data management.

**Core Principle**: Trustworthy, professional interface that prioritizes data legibility and task completion efficiency.

---

## Typography System

**Font Family**: Inter (via Google Fonts CDN)
- Primary: Inter 400, 500, 600, 700
- Monospace numbers: Use `tabular-nums` class for financial figures

**Hierarchy**:
- Page Titles: text-3xl font-semibold
- Section Headers: text-xl font-semibold
- Card/Panel Titles: text-lg font-medium
- Body Text: text-base font-normal
- Labels: text-sm font-medium uppercase tracking-wide
- Financial Figures: text-lg font-semibold tabular-nums
- Table Headers: text-xs font-semibold uppercase tracking-wider
- Helper Text: text-sm text-gray-500

---

## Layout System

**Spacing Units**: Tailwind spacing - primarily use 2, 4, 6, 8, 12, 16, 20, 24
- Component padding: p-6 to p-8
- Section spacing: space-y-6 or space-y-8
- Form field gaps: gap-4 or gap-6
- Page margins: px-6 lg:px-8

**Container Strategy**:
- Dashboard Layout: Full-width with sidebar navigation (w-64)
- Content Area: max-w-7xl mx-auto
- Forms/Modals: max-w-2xl
- Invoice Preview: max-w-4xl

---

## Component Library

### Navigation
**Sidebar Navigation** (Left-aligned, fixed):
- Width: w-64
- Items: py-2 px-4 with icons from Heroicons
- Active state: Subtle background, medium font weight
- Sections: Dashboard, Invoices, Clients, Settings

**Top Bar**:
- Company logo/name (left)
- Search functionality (center)
- User profile + notifications (right)

### Dashboard Components

**Stats Cards** (Grid layout):
- 4-column grid (grid-cols-1 md:grid-cols-2 lg:grid-cols-4)
- Cards: p-6, rounded-lg, border
- Metric value: Large, bold
- Metric label: Small, uppercase
- Trend indicator: Icon + percentage

**Invoice Table**:
- Striped rows with hover states
- Columns: Invoice #, Client, Date, Amount, Status, Actions
- Status badges: Rounded-full px-3 py-1 text-xs
- Sortable headers with icons
- Action buttons: Icon-only for edit/delete/download

### Forms & Inputs

**Invoice Creation Form**:
- Two-column layout for client details (grid-cols-2 gap-6)
- Full-width for line items table
- Form fields: border, rounded-md, p-3
- Labels above inputs: text-sm font-medium mb-1
- Line items: Dynamic add/remove with + / - buttons

**Line Items Table**:
- Columns: Description, Quantity, Price, Amount
- Editable inline cells
- Auto-calculating totals
- "Add Line Item" button below table

**Summary Panel** (Right-aligned):
- Fixed width (w-80)
- Subtotal, Tax (with %), Total rows
- Text-right alignment for numbers
- Total: Larger, bold font

### Modals & Overlays

**PDF Preview Modal**:
- max-w-4xl centered overlay
- White background with A4 proportions
- Professional invoice template with company header
- Print/Download buttons in modal footer

**Client Quick-Add**:
- Compact form (max-w-md)
- Essential fields only: Name, Email, Address
- Save & Close actions

### Buttons & Actions

**Primary Action**: px-4 py-2 rounded-md font-medium
**Secondary Action**: Border variant
**Destructive**: Used sparingly for delete operations
**Icon Buttons**: p-2 rounded-md (for table actions)

**CTA Hierarchy**:
- "Create Invoice": Primary, prominent on dashboard
- "Save Draft" / "Send Invoice": Primary in forms
- "Cancel" / "Delete": Secondary/Destructive

---

## Data Display Patterns

**Financial Figures**:
- Always right-aligned in tables
- Tabular numbers for alignment
- Currency symbols consistently placed
- Negative values: Subtle indication (parentheses or minus)

**Status Indicators**:
- Draft: Neutral tone
- Sent: Info tone
- Paid: Success tone
- Overdue: Warning/error tone
- Rounded badges with clear labels

**Empty States**:
- Centered content with icon
- Helpful message + primary action
- "Create your first invoice" messaging

---

## Responsive Behavior

**Desktop (lg+)**: Sidebar + content area
**Tablet (md)**: Collapsible sidebar, 2-column grids
**Mobile**: Stack all columns, hamburger menu, full-width tables with horizontal scroll if needed

---

## Icons
**Library**: Heroicons (via CDN)
- Navigation: outline style
- Actions: mini/solid style for buttons
- Status indicators: solid style for badges

---

## Accessibility
- All form inputs with associated labels
- Clear focus states on interactive elements
- Sufficient contrast for text and financial figures
- Keyboard navigation for all actions
- ARIA labels for icon-only buttons