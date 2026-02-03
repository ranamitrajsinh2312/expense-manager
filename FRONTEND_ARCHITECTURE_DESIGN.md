# EXPENSE & INCOME MANAGEMENT SYSTEM
## Frontend Architecture Design Document

**Date:** January 9, 2026  
**Project:** Expense Manager Frontend  
**Status:** Complete Design Specification

---

## TABLE OF CONTENTS

1. Overall Frontend User Flow
2. Screen-Wise UI Flow and Screen Names
3. Component Breakdown Per Screen
4. State Management Approach
5. Form Validations and UX Behavior
6. Table Features (Search, Sort, Filter, Pagination)
7. File Upload UX for Attachments
8. Dashboard & Analytics UI Ideas
9. Responsive Design Strategy
10. Folder Structure for Frontend
11. Naming Conventions
12. Recommended Tech Stack
13. Summary & Key Decisions

---

## 1. OVERALL FRONTEND USER FLOW

### User Journey Map

```
┌─────────────────┬──────────────────────────┬─────────────────────────┐
│ AUTHENTICATION  │    DAILY USAGE           │    ANALYTICS            │
├─────────────────┼──────────────────────────┼─────────────────────────┤
│ • Login         │ • Dashboard              │ • Reports & Analytics   │
│ • Register      │ • Quick Add Expense      │ • Export Data           │
│ • Forgot Pass   │ • Quick Add Income       │ • Trend Analysis        │
│ • Email Verify  │ • Manage Entries         │ • Category Summary      │
│ • Reset Pass    │ • View Ledger            │ • Project Overview      │
│                 │ • Manage People          │ • Date Range Compare    │
│                 │ • Manage Categories      │                         │
│                 │ • Manage Projects        │                         │
│                 │ • Profile Settings       │                         │
└─────────────────┴──────────────────────────┴─────────────────────────┘
```

### Flow Sequence

1. **Unauthenticated User** → Login/Register → Email Verification
2. **First-Time User** → Complete Profile → Setup Default Categories → Setup People → Dashboard
3. **Authenticated User** → Dashboard → Work with Data → View Reports → Manage Settings

---

## 2. SCREEN-WISE UI FLOW AND SCREEN NAMES

### A. AUTHENTICATION MODULE

| Screen | Route | Purpose | Key Elements |
|--------|-------|---------|--------------|
| Login Screen | `/auth/login` | Credentials validation | Email, Password, Remember Me, Forgot Password link |
| Register Screen | `/auth/register` | New user creation | Name, Email, Phone, Password, Confirm Password, Terms |
| Forgot Password | `/auth/forgot-password` | Password recovery | Email input, Submit, Success message |
| Reset Password | `/auth/reset-password/[token]` | Password change via link | New Password, Confirm Password, Submit |
| Email Verification | `/auth/verify-email/[token]` | Email confirmation | Auto-verify or resend link button |

### B. DASHBOARD MODULE

| Screen | Route | Purpose | Key Elements |
|--------|-------|---------|--------------|
| Dashboard | `/dashboard` | Central hub | Summary cards, Quick actions, Recent activity, Alerts |
| Dashboard Detail | `/dashboard/[period]` | Period-specific view | Date range, Comparison, Top categories, Top people |

### C. PEOPLE MODULE

| Screen | Route | Purpose | Key Elements |
|--------|-------|---------|--------------|
| People List | `/people` | View all people | Table, Add button, Search, Status filter, Actions |
| Add People | `/people/add` | Create new person | Form modal, Auto-generate code, Save & continue |
| Edit People | `/people/[id]/edit` | Update person details | Form modal, Validation, Delete button |
| People Ledger | `/people/[id]/ledger` | Transaction history | Expense list, Income list, Balance, Export |
| People Detail | `/people/[id]` | Summary view | Info card, Quick stats, Recent transactions, Actions |

### D. CATEGORIES & SUBCATEGORIES MODULE

| Screen | Route | Purpose | Key Elements |
|--------|-------|---------|--------------|
| Categories List | `/categories` | View all categories | Table, Add button, Search, Filter (Expense/Income), Status toggle |
| Add Category | `/categories/add` | Create category | Modal form, Logo upload, Type selection, Description |
| Edit Category | `/categories/[id]/edit` | Update category | Modal form, Toggle active status, Save |
| SubCategories List | `/categories/[id]/subcategories` | View sub-categories | Nested table/accordion, Add button, Edit inline, Toggle active |
| Add SubCategory | `/categories/[id]/subcategories/add` | Create sub-category | Modal form, Parent selection, Logo upload |
| Edit SubCategory | `/subcategories/[id]/edit` | Update sub-category | Modal form, Toggle active |

### E. PROJECTS MODULE

| Screen | Route | Purpose | Key Elements |
|--------|-------|---------|--------------|
| Projects List | `/projects` | View all projects | Cards/Grid view, Add button, Search, Status filter, Actions |
| Add Project | `/projects/add` | Create project | Modal form, Date range, Logo upload, Description |
| Project Detail | `/projects/[id]` | Project summary | Header info, Expense breakdown, Income breakdown, Budget vs actual, Participants |
| Project Expenses | `/projects/[id]/expenses` | Project expenses | Filtered expense list, Add button, Summary stats |
| Project Incomes | `/projects/[id]/incomes` | Project incomes | Filtered income list, Add button, Summary stats |

### F. EXPENSES MODULE

| Screen | Route | Purpose | Key Elements |
|--------|-------|---------|--------------|
| Expenses List | `/expenses` | View all expenses | Table, Add button, Search, Advanced filters, Sort, Pagination |
| Add Expense | `/expenses/add` | Create expense | Form modal, File upload, People selection, Category selection, Amount validation |
| Edit Expense | `/expenses/[id]/edit` | Update expense | Form modal, File management, Validation |
| Expense Detail | `/expenses/[id]` | Single expense view | Read-only details, Attachment preview, Edit/Delete buttons |
| Expense Filters | `/expenses?filters=...` | Advanced filtering | Date range, Category, Sub-category, People, Project, Amount range |

### G. INCOMES MODULE

| Screen | Route | Purpose | Key Elements |
|--------|-------|---------|--------------|
| Incomes List | `/incomes` | View all incomes | Table, Add button, Search, Advanced filters, Sort, Pagination |
| Add Income | `/incomes/add` | Create income | Form modal, File upload, People selection, Category selection, Amount validation |
| Edit Income | `/incomes/[id]/edit` | Update income | Form modal, File management, Validation |
| Income Detail | `/incomes/[id]` | Single income view | Read-only details, Attachment preview, Edit/Delete buttons |
| Income Filters | `/incomes?filters=...` | Advanced filtering | Date range, Category, Sub-category, People, Project, Amount range |

### H. REPORTS & ANALYTICS MODULE

| Screen | Route | Purpose | Key Elements |
|--------|-------|---------|--------------|
| Reports Dashboard | `/reports` | Analytics overview | Summary cards, Charts, Trends, Export button |
| Category Report | `/reports/categories` | Category-wise breakdown | Bar chart, Pie chart, Table, Date filter |
| People Report | `/reports/people` | People-wise summary | Ledger table, Bar chart, Status pie chart |
| Project Report | `/reports/projects` | Project-wise analysis | List, Budget tracking, Expense vs Income, Progress |
| Date Range Report | `/reports/compare` | Period comparison | Date range selector, Side-by-side comparison, Growth %, Charts |
| Export Report | `/reports/export` | Data export | Format selection (CSV, PDF), Date range, Custom fields |

### I. PROFILE & SETTINGS MODULE

| Screen | Route | Purpose | Key Elements |
|--------|-------|---------|--------------|
| Profile | `/profile` | User profile | Avatar upload, Name, Email, Phone, Bio, Edit button |
| Settings | `/settings` | User preferences | Theme toggle, Language, Notification preferences, Currency |
| Security | `/settings/security` | Password & sessions | Change password, Active sessions, Logout all devices |
| Data Management | `/settings/data` | Data controls | Export data, Clear cache, Delete account |

---

## 3. COMPONENT BREAKDOWN PER SCREEN

### A. AUTHENTICATION SCREENS

**Login Screen Components:**
- AuthContainer (layout wrapper)
- LoginForm (form control)
  - InputField (email)
  - PasswordInput (password with toggle visibility)
  - Checkbox (remember me)
  - Button (submit)
- Link (forgot password)
- AuthFooter (register link)
- AlertBanner (error/success messages)

**Register Screen Components:**
- AuthContainer
- RegisterForm
  - InputField (full name, email, phone)
  - PasswordInput (password, confirm password)
  - PasswordStrengthIndicator
  - Checkbox (terms acceptance)
  - Button (submit)
- AuthFooter (login link)

**Forgot Password Components:**
- AuthContainer
- ForgotPasswordForm
  - InputField (email)
  - Button (send link)
- SuccessMessage (confirmation message)

### B. DASHBOARD SCREEN

**Dashboard Components:**
- DashboardLayout (sidebar + main content)
- TopNavBar (user menu, notifications, search)
- SidebarNavigation (menu items, collapse toggle)
- SummaryCard (expense total, income total, balance, net flow)
  - Icon, Title, Amount, Percentage change, Trend indicator
- QuickActionButtons (add expense, add income, add person)
- PeriodSelector (today, this week, this month, this year, custom range)
- ActivityTimeline (recent 5 transactions)
  - Transaction item (date, person, category, amount, type badge)
- TopCategoriesChart (bar chart - top 5 expense/income categories)
- MonthlyTrendChart (line chart - monthly comparison)
- UpcomingBillsWidget (if applicable)
- AlertsWidget (warnings, budget exceeded, etc.)

### C. PEOPLE MODULE

**People List Screen Components:**
- PeopleListContainer
- ListHeader (title, add button, search bar)
- SearchBar (input with debounce, clear button)
- FilterBar (status filter, sort dropdown)
- PeopleTable
  - Columns: Code, Name, Email, Mobile, Status, Created Date, Actions
  - Actions: View Ledger, Edit, Delete
  - Hover actions with icons
- Pagination (if list > 10 items)
- EmptyState (no people found message)

**Add/Edit People Modal Components:**
- Modal (header, body, footer)
- FormSection (group related fields)
- InputField (people name, email, mobile)
- PasswordInput (password, optional for edit)
- TextArea (description)
- Toggle (is active)
- ButtonGroup (save, cancel)
- ValidationMessage (error/warning)

**People Ledger Screen Components:**
- LedgerHeader (person info card, back button)
  - Avatar, Name, Email, Mobile, Balance summary
- LedgerTabs (Expenses, Incomes, All)
- TransactionList (table or timeline view)
  - Columns: Date, Type, Category, Amount, Description, Actions
- LedgerSummary (total expense, total income, net balance)
- DateRangeFilter (start date, end date)
- ExportButton (CSV, PDF)

### D. CATEGORIES & SUBCATEGORIES

**Categories List Screen Components:**
- CategoriesListContainer
- ListHeader (title, add button)
- CategoriesTable
  - Columns: Name, Logo, Type (Expense/Income), Status, Sequence, Actions
  - Status toggle (inline)
  - Actions: Edit, View Subcategories, Delete
- TypeFilter (Expense, Income, Both)
- EmptyState

**Add/Edit Category Modal Components:**
- Modal
- FormSection
- InputField (category name, description)
- LogoUpload (drag-drop area, preview)
- TypeCheckboxes (is expense, is income)
- Toggle (is active)
- SequenceInput (numeric field)
- ButtonGroup (save, cancel)

**SubCategories List Components:**
- SubCategoriesList (nested view)
- SubCategoryRow (accordion/collapse format)
  - Parent category header
  - SubCategory items with edit/delete/toggle buttons
- AddSubCategoryButton (inline)

### E. PROJECTS MODULE

**Projects List Screen Components:**
- ProjectsListContainer
- ViewToggle (grid/list view switch)
- ListHeader (title, add button, search)
- ProjectCard (grid view) OR ProjectTable (list view)
  - Card: Logo, Name, Date range, Status badge, Actions menu
  - Table: Columns as card data
- StatusFilter (active, completed, all)
- Pagination
- EmptyState

**Project Detail Screen Components:**
- ProjectDetailHeader
  - Logo, Name, Date range, Description, Status badge
  - Action buttons (edit, delete, share)
- ProjectTabs (Overview, Expenses, Incomes)
- ProjectStats (cards: total expense, total income, net, participants count)
- ExpenseBreakdown (pie chart by category)
- IncomeBreakdown (pie chart by category)
- BudgetCard (if applicable - budget vs actual)
- ParticipantsList (people involved)
- RecentTransactions (last 10 transactions)

### F. EXPENSES & INCOMES MODULES

**Expenses List Screen Components:**
- ExpensesListContainer
- ListHeader (title, add button)
- AdvancedSearchBar (text search)
- FilterPanel (collapsible)
  - DateRangePicker (start, end)
  - CategorySelect (multi-select)
  - SubCategorySelect (dependent)
  - PeopleSelect (multi-select)
  - ProjectSelect (multi-select)
  - AmountRangeSlider (min-max)
  - DescriptionFilter (optional)
- SortDropdown (date, amount, people, category)
- ExpensesTable
  - Columns: Date, People, Category, Sub-Category, Amount, Description, Attachments, Actions
  - Row actions: View, Edit, Delete
  - Inline attachments icon with preview
- TableFooter (total amount, count)
- Pagination
- ViewToggle (table/timeline view for mobile)
- ExportButton (CSV, PDF)
- EmptyState

**Add/Edit Expense Modal Components:**
- Modal
- FormSection
- DatePicker (expense date)
- PeopleSelect (dropdown/search)
- CategorySelect (dropdown)
- SubCategorySelect (dependent on category, optional)
- ProjectSelect (optional dropdown)
- AmountInput (numeric, with currency symbol)
- DescriptionField (textarea)
- DetailField (textarea - more details)
- FileUploadArea (drag-drop, file preview)
  - Uploaded files list with remove button
  - File size, type indicators
  - Preview button (image thumbnail for images)
- ValidationMessage (error/warning)
- ButtonGroup (save, save & continue, cancel)

### G. REPORTS & ANALYTICS MODULE

**Reports Dashboard Components:**
- ReportsHeader (title, date range selector)
- SummaryCards (total expense, total income, net, comparison with previous period)
- TrendChart (line chart - expense vs income over time)
- TopCategoriesChart (bar chart - top 5 expense/income categories)
- CategoryBreakdown (pie chart - expense distribution)
- IncomeBreakdown (pie chart - income distribution)
- PeopleComparison (bar chart - top spenders/earners)
- ProjectSummary (table - project-wise P&L)
- QuickStats (cards: avg transaction, transaction count, unique people)
- ExportButton (CSV, PDF, Excel)
- FiltersButton (advanced filters)

### H. PROFILE & SETTINGS SCREENS

**Profile Screen Components:**
- ProfileContainer
- AvatarUpload (upload area, preview, remove)
- UserInfoCard
  - Display fields: Name, Email, Phone, Bio
  - Edit button
- EditProfileModal
  - InputFields (name, phone, bio)
  - AvatarUpload
  - SaveButton
- UserStats (account created date, last login, etc.)

**Settings Screen Components:**
- SettingsContainer
- SettingsSidebar (menu: General, Security, Data Management)
- SettingsPanel (content area)
  - **General Tab:**
    - ThemeToggle (light/dark)
    - LanguageSelect
    - CurrencySelect
    - NotificationToggles (email, in-app)
  - **Security Tab:**
    - ChangePasswordForm (old, new, confirm new)
    - ActiveSessionsList
    - LogoutAllButton
  - **Data Tab:**
    - ExportDataButton (CSV, JSON)
    - ClearCacheButton
    - DeleteAccountButton (with confirmation modal)

---

## 4. STATE MANAGEMENT APPROACH

### A. API Loading States

**State Pattern:** `IDLE → LOADING → SUCCESS | ERROR → IDLE`

**State Structure (per resource):**
```json
{
  "status": "idle|loading|success|error",
  "data": null,
  "error": {
    "code": "string",
    "message": "string",
    "timestamp": 0
  },
  "meta": {
    "lastFetch": 0,
    "isStale": false,
    "retryCount": 0
  }
}
```

### B. State Management Strategy (Next.js Recommended)

**Approach: Tanstack Query (React Query) + Zustand**

**1. Server State (Tanstack Query):**
- Cache management
- Background refetch
- Deduplication
- Pagination handling
- Automatic retry logic (3 retries with exponential backoff)

**2. Client State (Zustand):**
- UI state (modals, sidebars, filters)
- User authentication
- User preferences
- Temporary form state

**3. Context API (if needed):**
- Theme context
- Language/localization context
- Permission context

### C. Error Handling Strategy

| Error Type | UI Behavior | Retry Logic |
|-----------|-----------|------------|
| Network Error | Toast + Retry button | 3 auto-retries with exponential backoff |
| 4xx (Client Error) | Field-level errors in forms, Toast for others | No retry, show validation message |
| 401 (Unauthorized) | Redirect to login, save intended URL | Clear auth, prompt re-login |
| 403 (Forbidden) | Toast + redirect to dashboard | No retry |
| 500 (Server Error) | Toast + Retry button | 3 auto-retries |
| Timeout | Toast + Retry button | Manual retry or auto-refetch on reconnect |

**Error Display Hierarchy:**
1. Toast notifications (temporary, auto-dismiss)
2. Inline field errors (forms)
3. Alert banners (page-level)
4. Error modal (critical errors)

### D. Pagination State Management

**Pagination Pattern:**
```json
{
  "currentPage": 1,
  "pageSize": 10,
  "totalCount": 0,
  "totalPages": 0,
  "hasNextPage": false,
  "hasPreviousPage": false
}
```

**Implementation:**
- Default page size: 10 items
- Changeable page sizes: 10, 25, 50, 100
- URL-based pagination: `?page=1&pageSize=25`
- Persist last page size in localStorage
- Auto-reset to page 1 when filters change

### E. Caching Strategy

| Resource | Cache Time | Invalidation Trigger |
|----------|-----------|-------------------|
| User Profile | 30 minutes | Manual or logout |
| People List | 5 minutes | Add/Edit/Delete person |
| Categories | 10 minutes | Add/Edit/Delete category |
| Projects | 5 minutes | Add/Edit/Delete project |
| Expenses | 2 minutes | Add/Edit/Delete expense |
| Incomes | 2 minutes | Add/Edit/Delete income |
| Reports/Analytics | 15 minutes | Manual refresh |

### F. Optimistic Updates

Apply for **non-critical mutations:**
- Toggle category active status
- Quick edit people name
- Sort order changes

**Don't apply for:**
- Amount changes (requires server validation)
- People ledger updates
- Financial reports

### G. Loading Skeletons & Placeholders

**Skeleton Types:**
- TextSkeleton (single line text)
- CardSkeleton (summary card)
- TableSkeleton (full table rows, 5-10 rows)
- ChartSkeleton (chart placeholder)
- AvatarSkeleton (circular image placeholder)

**Skeleton Display Duration:** Show until data arrives (min 300ms, max 5s)

---

## 5. FORM VALIDATIONS AND UX BEHAVIOR

### A. Real-Time Validation Rules

| Field | Rules | Error Message |
|-------|-------|---------------|
| Email | Required, valid email format, unique | "Invalid email format" / "Email already registered" |
| Password | Min 8 chars, 1 uppercase, 1 number, 1 special | "Password must contain uppercase, number, and special char" |
| Confirm Password | Must match password field | "Passwords do not match" |
| Phone Number | 10+ digits (format flexible) | "Invalid phone number format" |
| Amount | Positive decimal, max 999,999.99 | "Invalid amount" |
| Date | Valid date, not future (for past entries) | "Select a valid date" |
| Name/Title Fields | 2-250 characters, alphanumeric + spaces | "Name must be 2-250 characters" |
| Description | Max 500 characters | "Description exceeds 500 characters" |
| File Upload | Max file size: 5MB, allowed types: JPG, PNG, PDF | "File too large" / "Invalid file type" |

### B. Form Submission UX

**Before Submit:**
1. Real-time validation with indicator (✓ ✗)
2. Submit button disabled if any error
3. Show error count badge

**During Submit:**
1. Loading spinner in button
2. Disable all form fields
3. Show progress indicator for file uploads
4. Show "Submitting..." text

**After Submit:**
1. Success: Toast notification + redirect or close modal
2. Error: Highlight error fields + show error toast
3. Partial error: Show which fields failed, allow retry

### C. Form Behavior Details

**Input Fields:**
- Debounce validation: 300ms after user stops typing
- Real-time feedback: Show ✓ when valid, ✗ when invalid
- Autocomplete: Enable for email, phone, name (from people list)
- Case handling: Names → Title case, Email → lowercase

**Dropdowns/Selects:**
- Searchable for lists > 5 items
- Multi-select for filters
- Single select for master data
- Virtual scrolling for lists > 100 items
- "Clear" button for optional fields

**Date Pickers:**
- Calendar popup on focus
- Keyboard navigation support
- Preset ranges: Today, Last 7 days, Last 30 days, This month, This year
- Range selection for reports

**File Uploads:**
- Drag-drop zone with "or click to select" text
- Show selected file(s) with size
- Preview thumbnail for images
- Remove button before upload
- Progress bar during upload

**Checkboxes/Toggles:**
- Immediate feedback (visual change)
- Confirmation modal for destructive toggles (if applicable)

### D. Form Validation Timing

| Event | Validation | Error Display |
|-------|-----------|--------------|
| onFocus | Check field definition | Nothing (prep) |
| onBlur | Full validation | Show error if invalid |
| onChange | Real-time validation | Show ✓ or ✗ indicator |
| onSubmit | Validate all fields | Show field errors + toast |

### E. Success/Error Messaging

**Success Toast:**
- Text: "Expense added successfully" / "Profile updated"
- Duration: 3-4 seconds
- Action: Optional "Undo" button (if applicable)
- Dismiss: Click anywhere or auto-dismiss

**Error Toast:**
- Text: Specific error (not generic "Something went wrong")
- Duration: 5-6 seconds
- Action: "Retry" button for network errors
- Dismiss: Click X or auto-dismiss

**Field Error:**
- Inline red text below field
- Red border on input
- Icon: ⚠ before error text

---

## 6. TABLE FEATURES (SEARCH, SORT, FILTER, PAGINATION)

### A. Global Search

**Implementation:**
- Text input with debounce (300ms)
- Search across: Name, Email, Code, Description fields
- Show "X results found" under input
- Highlight matching text in results
- Clear button (X icon) in input

**Search Behavior:**
- Case-insensitive
- Partial match supported
- Search in current filtered results
- Max 100 results shown, "Load more" button if > 100
- Placeholder: "Search by name, email, code..."

### B. Column Sorting

**Sort Features:**
- Clickable column headers
- Visual indicator: ↑ (ascending), ↓ (descending)
- One active sort at a time
- Click again to toggle direction
- Third click removes sort

**Default Sort Order:**
- People list: by name (A-Z)
- Expense/Income list: by date (newest first)
- Categories: by sequence, then name
- Projects: by creation date (newest first)

**Sortable Columns:**

| Module | Sortable Fields |
|--------|-----------------|
| People | Name, Email, Mobile, Created Date, Status |
| Categories | Name, Type, Sequence, Created Date |
| Projects | Name, Start Date, End Date, Created Date |
| Expenses | Date, Amount, People, Category, Created Date |
| Incomes | Date, Amount, People, Category, Created Date |

### C. Advanced Filters

**Filter UX:**
- Collapsible filter panel (desktop: side panel, mobile: drawer)
- Show active filter count badge
- "Clear all" button
- "Apply" button (or auto-apply on change)
- Filter state persists in URL query params

**Filter Types:**

| Module | Filters |
|--------|---------|
| People | Status (Active/Inactive), Create date range |
| Categories | Type (Expense/Income/Both), Status, Create date range |
| Projects | Status (Active/Completed), Date range |
| Expenses | Date range, Category (multi), Sub-category (multi), People (multi), Project (multi), Amount range |
| Incomes | Date range, Category (multi), Sub-category (multi), People (multi), Project (multi), Amount range |

**Filter Component Details:**
- **Date Range:** Start date + End date calendars, or preset buttons
- **Single Select:** Dropdown
- **Multi-select:** Checkboxes or tag-based select
- **Range Slider:** Min-Max amount filter
- **Toggle:** Active/Inactive status

**URL Pattern for Filters:**
```
/expenses?page=1&pageSize=25&sortBy=date&sortDir=desc&
categoryId=1,2,3&peopleId=5&dateFrom=2025-01-01&dateTo=2025-01-31&
amountMin=100&amountMax=5000
```

### D. Pagination

**Pagination UI:**
- Row count: "Showing 1-10 of 150 results"
- Page size selector: Dropdown (10, 25, 50, 100)
- Page number input: Jump to specific page (desktop only)
- Previous/Next buttons: Disabled if on first/last page
- First/Last page buttons: For large datasets (optional)

**Pagination Position:**
- Top of table: Page size selector
- Bottom of table: Previous, Page numbers, Next, Page size

**Mobile Pagination:**
- Simplified: Previous/Next buttons + current page indicator
- Page size selector in settings (if needed)
- Swipe to next page (optional gesture)

**Pagination Persistence:**
- URL param: `?page=2&pageSize=25`
- localStorage: Remember last selected page size

### E. Column Visibility (if applicable)

**For data-heavy modules (Expenses, Incomes):**
- Column settings icon (⚙) in table header
- Toggle checkboxes for each column
- Drag-to-reorder columns
- Save preference to localStorage

### F. Bulk Actions (if applicable)

**Implementation:**
- Checkbox column (select all at top)
- Bulk action toolbar appears when rows selected
- Actions: Delete, Export, Change status, Assign project (contextual)

**Delete Confirmation:**
- Modal with message: "Delete X selected items?"
- Show first 3 items being deleted
- Confirm button (destructive style) + Cancel

### G. Row Hover Actions

**Standard Row Actions:**
- View/Details (eye icon)
- Edit (pencil icon)
- Delete (trash icon)
- Overflow menu (⋮) for more options

**Action Behavior:**
- Actions visible on hover (desktop)
- Always visible on mobile
- Icons with tooltips on hover
- Delete shows confirmation modal

### H. Empty States

**Empty Table Message:**
```
[Icon: folder or inbox]
"No results found"
"Try adjusting your filters or search terms"
[Clear filters button] [Add new button]
```

**Empty After Delete:**
```
[Icon: success or folder]
"All items have been deleted"
[Go back button] [Create new button]
```

### I. Table Performance

- Virtual scrolling for lists > 100 rows
- Debounced search (300ms)
- Pagination (10 items default)
- Memoized row components
- Lazy load images (avatars, logos)

---

## 7. FILE UPLOAD UX FOR ATTACHMENTS

### A. Upload Area Design

**Desktop:**
```
┌─────────────────────────────────────────┐
│ 📎 Drag files here or                   │
│    [Click to select files]              │
├─────────────────────────────────────────┤
│ Supported: JPG, PNG, PDF (Max 5MB each) │
└─────────────────────────────────────────┘
```

**Mobile:**
```
┌──────────────────────────────────────┐
│ 📎 Tap to select or take photo/video │
├──────────────────────────────────────┤
│ Max 5MB per file                     │
└──────────────────────────────────────┘
```

### B. File Selection & Validation

**On File Selection:**
1. Validate file type (whitelist: JPG, PNG, PDF)
2. Validate file size (max 5MB per file)
3. Show error toast if invalid
4. Proceed only if valid

**Multi-file Upload:**
- Allow up to 5 files per expense/income
- Add button remains visible after first file

### C. Uploaded Files Display

**File List Item:**
```
[Icon] Filename.pdf (2.3 MB)  [👁 Preview] [✕ Remove]
```

**File Types with Icons:**
- 📄 PDF
- 🖼️ JPG/PNG/WebP
- 📋 Other documents

**Actions:**
- **Preview:** Opens lightbox for images, PDF viewer for PDFs
- **Remove:** Delete from upload list before form submission

### D. Upload Progress

**During Upload:**
1. Show progress bar (0-100%)
2. Show bytes uploaded: "2.3 MB / 5 MB"
3. Allow cancel upload (✕ button)
4. Disable form submission until complete

**Upload Completion:**
- Progress bar → ✓ checkmark (green)
- Show file size & timestamp
- Show preview thumbnail

### E. Image Preview

**Thumbnail Display:**
- Size: 60px × 60px (square)
- Aspect ratio: Cover (crop to fit)
- Border: Light gray 1px
- Hover: Show remove button overlay

**Preview Modal:**
- Full-screen lightbox
- Navigation (prev/next for multiple files)
- Download button
- Close button
- Show filename & size

### F. File Upload Edge Cases

| Scenario | Behavior |
|----------|----------|
| File too large | Toast: "File exceeds 5MB limit" |
| Invalid file type | Toast: "JPG, PNG, PDF only" |
| Duplicate file | Allow (different uploads can have same file) |
| Network error mid-upload | Show error, allow retry |
| Form submit with pending uploads | Disable submit button until done |

### G. Attachments in Read-Only View

**Expense/Income Detail Screen:**
```
Attachments: [2 files]
[🖼️ Receipt.jpg] (1.2 MB)  [👁 View]  [⬇️ Download]
[📄 Invoice.pdf]  (2.8 MB)  [👁 View]  [⬇️ Download]
```

---

## 8. DASHBOARD & ANALYTICS UI IDEAS

### A. Dashboard Overview (Main Entry Point)

**Layout Structure:**
```
┌─────────────────────────────────────────────────────┐
│  TopNavBar (User Menu, Notifications, Profile)      │
├──────────────┬──────────────────────────────────────┤
│              │                                        │
│  Sidebar     │  ┌──────────────────────────────────┐ │
│  - Dashboard │  │ Period Selector (Today / Week /  │ │
│  - People    │  │ Month / Year / Custom)           │ │
│  - Categories│  └──────────────────────────────────┘ │
│  - Projects  │                                        │
│  - Expenses  │  Summary Cards (4 columns)            │
│  - Incomes   │  - Expense Total                      │
│  - Reports   │  - Income Total                       │
│  - Settings  │  - Net Balance                        │
│              │  - Net Flow                           │
└──────────────┴──────────────────────────────────────┘
```

### B. Summary Cards Design

**Card Format (Each):**
```
┌───────────────────────────────┐
│ 💰 Label (Total Expense)      │  ← Icon + Label
│                               │
│ $5,000.00                     │  ← Amount (large, bold)
│ ↑ +12% vs last period         │  ← Trend indicator
│ Last updated: 2 min ago       │  ← Metadata
└───────────────────────────────┘
```

**Card Variants:**
- **Expense Card:** Red icon, ascending = negative trend, descending = positive
- **Income Card:** Green icon, ascending = positive trend, descending = negative
- **Net Balance Card:** Blue icon, shows total balance
- **Net Flow Card:** Purple icon, shows net balance per period

**Interactive Features:**
- Hover: Show detail tooltip (last transaction, contributor)
- Click: Navigate to related list with pre-filtered view

### C. Charts & Visualizations

**1. Monthly Trend Chart (Line Chart)**

Shows expense vs income comparison over 12 months with:
- X-axis: Last 12 months or custom range
- Y-axis: Amount
- Two lines: Expense (red), Income (green)
- Legend: Toggle lines on/off
- Tooltip on hover: Show exact values

**2. Top Categories Chart (Bar Chart)**

Horizontal bar chart showing top 5 expense categories:
- Color-coded by category
- Show amount on right side
- Click bar to filter expenses by category

**3. Category Distribution Pie Chart**

Donut chart showing expense distribution:
- Color per category
- Show percentage + amount in tooltip
- Click slice to drill-down

**4. People Comparison (Bar Chart)**

Horizontal bar chart showing top spenders:
- Sorted by amount (descending)
- Show top 5-10 people
- Click to view ledger

### D. Activity Timeline Widget

**Recent Transactions (Last 5):**
```
┌─────────────────────────────────────┐
│ Recent Activity                  ⟳  │
├─────────────────────────────────────┤
│ ⬇️  1 Jan, 2:30 PM                 │
│ Expense: $150 - Food                │
│ By: John Doe                        │
├─────────────────────────────────────┤
│ ⬆️  31 Dec, 11:00 AM                │
│ Income: $2,000 - Salary             │
│ From: Jane Smith                    │
├─────────────────────────────────────┤
│ ⬇️  30 Dec, 6:15 PM                 │
│ Expense: $450 - Office Supplies     │
│ By: Bob Wilson                      │
├─────────────────────────────────────┤
│ [View all]                          │
└─────────────────────────────────────┘
```

- Timeline icon (⬇️ expense, ⬆️ income)
- Date & time
- Amount & category
- People involved
- Click to view full transaction detail

### E. Quick Stats Widget

**Metrics Cards:**
- Average Transaction: $450
- Total Transactions: 25
- Unique People: 8
- Budget Utilized: 65%

---

## 9. RESPONSIVE DESIGN STRATEGY

### A. Breakpoint Strategy (Desktop-First)

| Breakpoint | Screen Size | Device | Adjustments |
|-----------|-----------|--------|------------|
| xl | 1920px+ | Large Desktop | Full sidebar, all columns visible |
| lg | 1280px - 1919px | Desktop | Standard layout |
| md | 768px - 1279px | Tablet (Landscape) | Collapse sidebar to icons |
| sm | 480px - 767px | Tablet (Portrait) / Small phone | Drawer sidebar, stack cards, hide non-essential columns |
| xs | < 480px | Mobile Phone | Full mobile layout, swipe navigation |

### B. Layout Adaptations

**Desktop (lg+):**
- Sidebar always visible (250px width)
- 3-4 column layouts possible
- All table columns visible
- Side panels for filters/details
- Hover states for interactions

**Tablet (md):**
- Sidebar collapses to icon bar (80px)
- Show sidebar menu on toggle
- 2 column layouts
- Fewer table columns (hide non-critical)
- Swipe gestures for navigation

**Mobile (sm, xs):**
- Full-screen drawer sidebar
- Single column layout
- Stacked cards (summary cards full-width)
- Essential table columns only
- Bottom tab bar navigation (optional)
- Touch-friendly button sizes (44px minimum)

### C. Navigation Adaptations

**Desktop:**
- Sidebar menu always visible
- Top navbar with user menu, notifications
- Breadcrumbs for sub-pages

**Tablet:**
- Collapsed sidebar (icons only)
- Top navbar with menu toggle
- Breadcrumbs optional

**Mobile:**
- Full-screen drawer on menu icon
- Bottom tab bar (Dashboard, Expenses, Incomes, People, Menu)
- OR Full drawer with menu items
- Breadcrumbs for navigation

### D. Table Adaptations

**Desktop:**
- All columns visible
- Column sorting, filtering, pagination
- Hover actions

**Tablet:**
- Hide secondary columns (Code, Created Date)
- Keep: Date, Name/Category, Amount, Actions
- Swipe left for more actions
- Pagination: Show page size selector, but simplified

**Mobile:**
- Show only: Name/Category, Amount, Actions
- Actions in overflow menu (⋮)
- Swipe right/left for navigation
- Card view alternative to table
- Simple pagination: Previous/Next only

### E. Form Adaptations

**Desktop:**
- Multi-column forms (2-3 columns)
- Inline validation
- All fields visible

**Tablet:**
- Single column forms
- Inline validation
- Accordions for grouped sections

**Mobile:**
- Single column forms
- Validation on blur
- Large inputs (min 44px height)
- Numeric keyboard for amount fields
- Date picker (native on mobile)

### F. Chart Adaptations

**Desktop:**
- Full-size charts
- Legends on right/bottom
- Tooltips on hover

**Tablet:**
- Medium-size charts
- Legends on bottom
- Tooltips on hover

**Mobile:**
- Smaller charts (full-width, fixed height)
- Legends below chart
- Tap to show tooltips
- Horizontal scroll for complex charts (optional)

### G. Modal Adaptations

**Desktop:**
- Center modal (600-800px wide)
- Darkened backdrop

**Tablet:**
- Slightly larger modal (80% width)
- Full-height if content is long

**Mobile:**
- Full-screen modal or drawer from bottom
- Close button on top-left
- Scroll content inside modal

### H. Touch & Gesture Interactions (Mobile)

**Gestures:**
- **Tap:** Open/select items
- **Swipe Left:** Show more actions (table rows)
- **Swipe Right:** Go back / Show sidebar
- **Swipe Up:** Dismiss keyboard
- **Double Tap:** Edit (if applicable)
- **Long Press:** Context menu (if applicable)

**Touch Targets:**
- Minimum size: 44×44px
- Padding: 8px between targets
- Icons: 24×24px actual size, 40×40px touch area

### I. Image & Media Adaptations

**Desktop:**
- Full-resolution images
- Large previews (400×400px)

**Tablet:**
- Medium-resolution images
- Medium previews (250×250px)

**Mobile:**
- Compressed/optimized images
- Small previews (100×100px)
- Lazy loading below fold

### J. CSS Architecture (Tailwind CSS Recommended)

**Responsive Utility Strategy:**
```
Classes follow pattern: base | sm: | md: | lg: | xl: | 2xl:

Example:
<div class="w-full md:w-2/3 lg:w-3/4">
  <!-- full-width on mobile, 2/3 on tablet, 3/4 on desktop -->
</div>

<table class="block md:table">
  <!-- card view on mobile, table on tablet+ -->
</table>
```

---

## 10. FOLDER STRUCTURE FOR FRONTEND (Next.js 14+)

### A. Root Project Structure

```
expense-manager-frontend/
├── public/
│   ├── images/
│   │   ├── logos/
│   │   ├── icons/
│   │   └── illustrations/
│   ├── fonts/
│   └── favicons/
│
├── src/
│   ├── app/
│   │   ├── layout.tsx
│   │   ├── page.tsx
│   │   ├── globals.css
│   │   ├── (auth)/
│   │   │   ├── layout.tsx
│   │   │   ├── login/page.tsx
│   │   │   ├── register/page.tsx
│   │   │   ├── forgot-password/page.tsx
│   │   │   ├── reset-password/[token]/page.tsx
│   │   │   └── verify-email/[token]/page.tsx
│   │   │
│   │   ├── (dashboard)/
│   │   │   ├── layout.tsx
│   │   │   ├── dashboard/page.tsx
│   │   │   ├── people/
│   │   │   ├── categories/
│   │   │   ├── projects/
│   │   │   ├── expenses/
│   │   │   ├── incomes/
│   │   │   ├── reports/
│   │   │   ├── profile/page.tsx
│   │   │   └── settings/
│   │   │
│   │   └── api/
│   │       ├── auth/
│   │       └── upload/
│   │
│   ├── components/
│   │   ├── auth/
│   │   ├── layout/
│   │   ├── common/
│   │   ├── form/
│   │   ├── table/
│   │   ├── charts/
│   │   ├── dashboard/
│   │   ├── people/
│   │   ├── categories/
│   │   ├── projects/
│   │   ├── expenses/
│   │   ├── incomes/
│   │   ├── reports/
│   │   └── profile/
│   │
│   ├── hooks/
│   │   ├── api/
│   │   ├── ui/
│   │   ├── auth/
│   │   └── index.ts
│   │
│   ├── services/
│   │   ├── api.ts
│   │   ├── auth.service.ts
│   │   ├── users.service.ts
│   │   ├── people.service.ts
│   │   ├── categories.service.ts
│   │   ├── subcategories.service.ts
│   │   ├── projects.service.ts
│   │   ├── expenses.service.ts
│   │   ├── incomes.service.ts
│   │   ├── reports.service.ts
│   │   ├── upload.service.ts
│   │   └── index.ts
│   │
│   ├── store/
│   │   ├── authStore.ts
│   │   ├── uiStore.ts
│   │   ├── filterStore.ts
│   │   ├── settingsStore.ts
│   │   └── index.ts
│   │
│   ├── context/
│   │   ├── AuthContext.tsx
│   │   ├── ThemeContext.tsx
│   │   ├── LanguageContext.tsx
│   │   └── PermissionContext.tsx
│   │
│   ├── types/
│   │   ├── api.types.ts
│   │   ├── models.types.ts
│   │   ├── ui.types.ts
│   │   ├── form.types.ts
│   │   ├── chart.types.ts
│   │   ├── filter.types.ts
│   │   ├── table.types.ts
│   │   └── index.ts
│   │
│   ├── constants/
│   │   ├── api.constants.ts
│   │   ├── validation.constants.ts
│   │   ├── ui.constants.ts
│   │   ├── messages.constants.ts
│   │   ├── pagination.constants.ts
│   │   ├── date.constants.ts
│   │   ├── routes.constants.ts
│   │   └── index.ts
│   │
│   ├── utils/
│   │   ├── format.utils.ts
│   │   ├── validation.utils.ts
│   │   ├── api.utils.ts
│   │   ├── string.utils.ts
│   │   ├── number.utils.ts
│   │   ├── date.utils.ts
│   │   ├── file.utils.ts
│   │   ├── array.utils.ts
│   │   ├── object.utils.ts
│   │   ├── storage.utils.ts
│   │   ├── export.utils.ts
│   │   └── index.ts
│   │
│   ├── lib/
│   │   ├── axios.ts
│   │   ├── react-query.ts
│   │   ├── zustand.ts
│   │   ├── chart-library.ts
│   │   └── index.ts
│   │
│   ├── middleware/
│   │   ├── auth.middleware.ts
│   │   └── index.ts
│   │
│   ├── styles/
│   │   ├── tailwind.css
│   │   ├── animations.css
│   │   ├── themes.css
│   │   └── variables.css
│   │
│   └── config/
│       ├── app.config.ts
│       ├── api.config.ts
│       └── index.ts
│
├── .env.local
├── .env.example
├── .eslintrc.json
├── .prettierrc
├── tailwind.config.ts
├── tsconfig.json
├── next.config.ts
├── package.json
├── package-lock.json
└── README.md
```

### B. Component File Structure (Example for Complex Component)

```
components/
├── expenses/
│   ├── ExpenseForm/
│   │   ├── ExpenseForm.tsx
│   │   ├── ExpenseForm.types.ts
│   │   ├── ExpenseForm.module.css
│   │   ├── useExpenseForm.ts
│   │   ├── validation.ts
│   │   └── __tests__/
│   │       └── ExpenseForm.test.tsx
│   │
│   ├── ExpenseTable/
│   │   ├── ExpenseTable.tsx
│   │   ├── ExpenseTable.types.ts
│   │   ├── ExpenseTableRow.tsx
│   │   ├── ExpenseTableCell.tsx
│   │   └── __tests__/
│   │       └── ExpenseTable.test.tsx
│   │
│   └── ExpenseFilters/
│       ├── ExpenseFilters.tsx
│       ├── ExpenseFilters.types.ts
│       └── useExpenseFilters.ts
```

---

## 11. NAMING CONVENTIONS FOR PAGES, COMPONENTS, HOOKS, AND SERVICES

### A. File & Folder Naming

**General Rules:**
- Use PascalCase for component files
- Use camelCase for utility, service, hook, type files
- Use kebab-case for route/folder names
- Use UPPER_SNAKE_CASE for constants

**Examples:**

| Type | Format | Example |
|------|--------|---------|
| Page/Component | PascalCase.tsx | Dashboard.tsx, ExpenseForm.tsx, PeopleTable.tsx |
| Hook | camelCase.ts | useExpenses.ts, usePagination.ts, useAuth.ts |
| Service | camelCase.service.ts | people.service.ts, expenses.service.ts |
| Type/Interface | PascalCase.ts | Expense.types.ts, User.types.ts |
| Utility | camelCase.utils.ts | format.utils.ts, validation.utils.ts |
| Constant | camelCase.constants.ts | pagination.constants.ts, validation.constants.ts |
| Context | PascalContext.tsx | AuthContext.tsx, ThemeContext.tsx |
| Store | camelStore.ts | authStore.ts, uiStore.ts |
| Route Folder | kebab-case | /people, /add-expense, /edit-category |

### B. Page Naming

All pages use `page.tsx` filename, directory name represents the route.

**Route Hierarchy Pattern:**

| Route Pattern | File Location | Naming |
|---------------|---------------|--------|
| `/dashboard` | `app/(dashboard)/dashboard/page.tsx` | `page.tsx` |
| `/people` | `app/(dashboard)/people/page.tsx` | `page.tsx` |
| `/people/add` | `app/(dashboard)/people/add/page.tsx` | `page.tsx` |
| `/people/[id]` | `app/(dashboard)/people/[id]/page.tsx` | `page.tsx` |
| `/expenses?filters=...` | `app/(dashboard)/expenses/page.tsx` | `page.tsx` |

### C. Component Naming

**Naming Pattern:** `[Entity][Feature][Type]`

**Examples:**

| Pattern | Component Name | File |
|---------|---|---|
| Container | ExpenseListContainer | ExpenseListContainer.tsx |
| Form | ExpenseForm, PeopleForm | ExpenseForm.tsx |
| Table | ExpenseTable, PeopleTable | ExpenseTable.tsx |
| Card | SummaryCard, ProjectCard | SummaryCard.tsx |
| Row/Item | ExpenseTableRow, PeopleListItem | ExpenseTableRow.tsx |
| Filter | ExpenseFilters, PeopleFilters | ExpenseFilters.tsx |
| Modal/Dialog | DeleteExpenseModal, AddPeopleDialog | DeleteExpenseModal.tsx |
| Header/Section | PageHeader, FormSection | PageHeader.tsx |
| Widget | ActivityWidget, QuickStatsWidget | ActivityWidget.tsx |
| Layout | DashboardLayout, AuthLayout | DashboardLayout.tsx |
| Wrapper | AuthContainer, ListContainer | AuthContainer.tsx |

### D. Hook Naming

**Naming Pattern:** `use[Entity][Action]` or `use[Feature]`

**Examples:**

| Category | Pattern | Examples |
|----------|---------|----------|
| Data Fetching | useGet[Entity] | useGetExpenses, useGetPeople, useGetCategories |
| Mutations | use[Action][Entity] | useAddExpense, useUpdatePeople, useDeleteProject |
| UI State | use[UIElement] | useModal, useToast, usePagination |
| Form | use[Entity]Form | useExpenseForm, usePeopleForm |
| Auth | use[Action] | useLogin, useLogout, useAuth |
| Local State | use[State] | useLocalStorage, useSessionStorage, useFormState |
| Utility | use[Utility] | useDebounce, useClickOutside, useWindowSize |

### E. Service Naming

**Naming Pattern:** `[entity].service.ts`

**Service Classes:**

| Service | File | Export |
|---------|------|--------|
| People Service | people.service.ts | peopleService |
| Expense Service | expenses.service.ts | expenseService |
| Category Service | categories.service.ts | categoryService |
| Auth Service | auth.service.ts | authService |

**Service Method Pattern:**
```typescript
class PeopleService {
  async getPeople(params): Promise<PaginatedResponse<People>>;
  async getPeopleById(id): Promise<People>;
  async createPeople(data): Promise<People>;
  async updatePeople(id, data): Promise<People>;
  async deletePeople(id): Promise<void>;
  async getPeopleLedger(id, params): Promise<Ledger>;
}
```

### F. Type/Interface Naming

**Naming Pattern:** `[Entity][Suffix]`

**Suffixes:**

| Suffix | Purpose | Example |
|--------|---------|---------|
| *(no suffix)* | Main model type | type Expense = { ... } |
| Input | Create/Update input | type CreateExpenseInput = { ... } |
| Response | API response | type ExpenseResponse = { ... } |
| Params | Function parameters | type GetExpensesParams = { ... } |
| Props | Component props | type ExpenseFormProps = { ... } |
| State | State object | type ExpenseState = { ... } |
| Filter | Filter object | type ExpenseFilter = { ... } |
| Error | Error type | type ExpenseError = { ... } |

### G. Constant Naming

**Naming Pattern:** `UPPER_SNAKE_CASE`

**Examples:**
- API_BASE_URL
- DEFAULT_PAGE_SIZE
- MIN_PASSWORD_LENGTH
- EMAIL_REGEX
- TOAST_DURATION

### H. Variable & Function Naming

**Naming Pattern:** `camelCase`

**Examples:**
- Variables: `expenseAmount`, `isLoading`, `userEmail`
- Functions: `formatCurrency()`, `validateEmail()`, `calculateNetIncome()`
- Event handlers: `handleFormSubmit()`, `handleInputChange()`, `handleDeleteClick()`

### I. Query Key Naming (Tanstack Query)

**Naming Pattern:** `[entity, action, params]` (array format)

**Examples:**
```typescript
['people']
['people', { page: 1, pageSize: 10 }]
['people', id]
['people', id, 'ledger']
['expenses', { page: 1, pageSize: 10 }]
```

### J. Environment Variable Naming

**Naming Pattern:** `NEXT_PUBLIC_[NAME]` (for client-side)

**Examples:**
- NEXT_PUBLIC_API_BASE_URL
- NEXT_PUBLIC_API_TIMEOUT
- NEXT_PUBLIC_AUTH_TOKEN_KEY
- NEXT_PUBLIC_ENABLE_REPORTS

---

## 12. RECOMMENDED TECH STACK FOR FRONTEND

| Category | Recommendation | Rationale |
|----------|---|---|
| Framework | Next.js 14+ (App Router) | Server components, built-in API routes, SSR/SSG, file-based routing |
| Language | TypeScript | Type safety, better IDE support, reduced runtime errors |
| UI Library | Shadcn/ui + Tailwind CSS | Pre-built components, highly customizable, responsive |
| State Management | Zustand + Tanstack Query | Lightweight, performant, separate UI & server state |
| Form Management | React Hook Form | Minimal re-renders, performant, easy validation |
| HTTP Client | Axios with interceptors | Request/response interceptors, error handling |
| Charts | Recharts or Chart.js | React-friendly, responsive, customizable |
| Data Table | TanStack Table (React Table) | Headless, composable, powerful features |
| Validation | Zod or Yup | Schema validation, type-safe, reusable |
| Date Management | Day.js or date-fns | Lightweight, immutable, extensive utilities |
| Testing | Jest + React Testing Library | Component testing, integration tests |
| Linting | ESLint + Prettier | Code quality, consistent formatting |
| Package Manager | pnpm or npm | Fast, reliable package management |

---

## 13. SUMMARY: KEY ARCHITECTURAL DECISIONS

### ✅ Best Practices Implemented

1. **Modular Architecture** — Components organized by feature, not by type
2. **Separation of Concerns** — UI, Business Logic, API calls separated
3. **Type Safety** — Full TypeScript coverage with interfaces
4. **Scalability** — Folder structure supports 100+ components
5. **Performance** — Code splitting, pagination, virtual scrolling, caching
6. **Accessibility** — Semantic HTML, ARIA labels, keyboard navigation
7. **Responsiveness** — Mobile-first with Tailwind breakpoints
8. **Error Handling** — Comprehensive error states, retry logic, user feedback
9. **State Management** — Clear separation of server & client state
10. **Developer Experience** — Consistent naming, clear file structure, reusable patterns

### Deployment Considerations

- **Hosting:** Vercel, AWS Amplify, or Netlify
- **CDN:** Cloudflare for static assets
- **Environment:** Separate .env for dev, staging, production
- **Build Optimization:** Image optimization, code splitting, minification
- **Monitoring:** Sentry for error tracking, LogRocket for user behavior
- **Analytics:** Google Analytics, Mixpanel, or Amplitude
- **Security:** HTTPS only, secure cookies, CORS headers, rate limiting

---

## DOCUMENT METADATA

- **Document Type:** Frontend Architecture Design Specification
- **Project:** Expense & Income Management System
- **Created:** January 9, 2026
- **Version:** 1.0 (Complete)
- **Format:** Markdown (Convert to PDF/Word as needed)
- **Status:** Production-Ready Design

### How to Convert This Document

**To PDF:**
- **VS Code:** Install "Markdown PDF" extension
- **Online:** Use pandoc.org or markdown-to-pdf.com
- **Word:** Copy markdown → paste into Word → use "Markdown" import

**To Word (.docx):**
- Use Pandoc: `pandoc FRONTEND_ARCHITECTURE_DESIGN.md -o design.docx`
- Or copy to Word and apply Heading styles

---

**END OF DOCUMENT**

This comprehensive design document provides a complete, production-ready blueprint for your Expense & Income Management System frontend. All systems are modular, scalable, and follow industry best practices.
