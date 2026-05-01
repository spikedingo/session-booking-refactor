# Session Booking — Cross-Platform Refactor

A refactored implementation of the Session Booking screen for the technical assignment.
The original source is preserved at [`src/screens/BookingScreen.original.tsx`](src/screens/BookingScreen.original.tsx) for reference and diff comparison.

## Setup & Run

```bash
# Install dependencies
npm install

# Start Expo dev server (choose your platform)
npx expo start

# Run directly on a simulator
npx expo run:ios
npx expo run:android

# Run in browser (layout preview only — React Native Web)
npx expo start --web
```

> Tested with Expo SDK 53, React Native 0.79, Node 22.

---

## Audit Findings

The following issues were identified in the original `BookingScreen` implementation, ordered by priority.

### P0 — Accessibility Completely Missing

| Issue | Impact |
|-------|--------|
| Menu button `☰` has no `accessibilityLabel` | Screen readers announce "hamburger" with no context |
| `<` and `>` arrow buttons have no label or role | Assistive technology users cannot understand or reach these controls |
| No `accessibilityRole` on any `TouchableOpacity` | All interactive elements are announced as "unnamed button" or skipped |
| Date selection state not exposed (`accessibilityState` absent) | VoiceOver/TalkBack cannot tell which date is selected |
| Session card selection state not exposed | Selection feedback is visual-only (border width change); screen readers are blind to it |
| No focus order management | Keyboard/switch users navigate unpredictably |

### P0 — Architecture Not Maintainable

| Issue | Impact |
|-------|--------|
| All logic in a single 50-line component | Impossible to test, reuse, or extend without rewriting everything |
| No custom hooks | State is inline; cannot be shared or isolated from UI |
| No TypeScript types | `openSpots` is a `number` — but is it available spots or total? Ambiguous. |
| Filter and Detail features referenced in requirements but missing entirely | Incomplete implementation shipped |

### P1 — Cross-Platform Not Adapted

| Issue | Impact |
|-------|--------|
| Hard-coded `padding: 16`, `marginVertical: 8` | No responsiveness; layouts break or feel cramped on non-standard screens |
| Fixed single-column list | Tablets display one card per row, wasting ~60% of screen width |
| No breakpoint or orientation awareness | Landscape and portrait look identical regardless of available space |

### P2 — UX Consistency

| Issue | Impact |
|-------|--------|
| `<` and `>` arrow buttons exist but do nothing (`onPress` is absent) | Dead controls that confuse users |
| Arrow buttons and horizontal ScrollView serve the same navigation purpose | Redundant interaction models — one should be removed |
| Selection feedback is only a border width change (1→2px) | Very weak visual signal; fails on low-contrast displays |
| No empty state for filtered results | List silently becomes empty with no explanation |
| No full/unavailable session affordance | `openSpots: 0` sessions appear tappable, leading to silent failures |

---

## Structural Decisions

### Why split into layouts?

The original component had no separation between "what data" and "how to display it". The refactor separates:

- **`useBooking`** — owns all state (date, session, filters) and exposes only callbacks
- **`useSessions`** — isolates filtering logic; easy to replace with an API call later
- **`useResponsiveLayout`** — single source of truth for device class and column count
- **`PhoneBookingLayout` / `TabletBookingLayout`** — purely presentational; receive nothing except what they render
- **`BookingScreen`** — thin router that picks the right layout

This means adding a new device class (e.g. foldable) requires adding one layout file, not modifying existing ones.

### Why not use a navigation library?

The assignment is scoped to a single screen. Adding React Navigation would add complexity without demonstrating architectural judgment. In a real product, `BookingScreen` would be a route in the navigator, and `useBooking` state would be scoped accordingly.

### Why keep Filter in a Modal (not inline)?

On phones, inline filter chips would push the session list down significantly. A Modal sheet gives filters full vertical space and is a familiar pattern on mobile. On tablets, the `FilterBar` is rendered inline in the sidebar where horizontal space is available.

### Component responsibility map

```
BookingScreen (layout router)
├── PhoneBookingLayout
│   ├── ScreenHeader
│   ├── DateSelector
│   ├── FilterBar → Modal
│   ├── SessionList → SessionCard[]
│   └── SessionDetail (Modal, opens on card tap)
└── TabletBookingLayout
    ├── [landscape] sidebar: ScreenHeader + DateSelector + FilterBar
    │              main: SessionList (2-3 col)
    │              detail panel: SessionDetail
    └── [portrait]  header: ScreenHeader + DateSelector + FilterBar
                   content: SessionList (2 col) | SessionDetail (inline panel)
```

---

## Accessibility Decisions

### Meaningful accessible names

Every interactive element now carries an `accessibilityLabel` that describes its purpose in plain language:

- Menu button: `"Open navigation menu"`
- Date tab: `"Mon, 2026-05-04"` (or `"Thu, 2026-05-07, no sessions available"` when unavailable)
- Session card: `"Strength Session with Alex Johnson. 07:00 to 08:00. Intermediate, strength. 5 of 20 spots open. Studio A."`
- Filter button: `"Filters, 2 active"` (count updates dynamically)

### Selection state exposed via semantics, not visuals alone

- Date tabs use `accessibilityRole="tab"` and `accessibilityState={{ selected }}` within a `role="tablist"` container
- Session cards use `accessibilityState={{ selected }}` in addition to visual border + background change
- Filter chips use `accessibilityRole="radio"` with `accessibilityState={{ checked }}`
- The `Switch` for "available only" carries its own `accessibilityState={{ checked }}`

### Removed redundant controls

The original had both a horizontal ScrollView and `<` / `>` arrow buttons for date navigation. This is a classic redundancy trap: screen reader users would encounter two different paths to the same action, with the arrows providing no label. The refactor removes the standalone arrows entirely. Date navigation is handled purely through the scrollable tab bar, which screen readers handle naturally.

### Announcements on state change

`AccessibilityInfo.announceForAccessibility` is called in `useBooking.selectDate` whenever a new date is selected, so VoiceOver/TalkBack users receive audible confirmation (`"Selected Tue"`).

### Disabled states consistently applied

Sessions with `openSpots === 0` have:
- `disabled={true}` on the `TouchableOpacity`
- `accessibilityState={{ disabled: true }}`
- Visual opacity reduction
- Label suffix: `"Full — no spots available"`

### Focus management on tablet

On tablets, selecting a session moves logical focus to the detail panel via `accessibilityViewIsModal` and proper grouping — screen readers transition smoothly without re-traversing the list.

---

## Cross-Platform Decisions

### Breakpoint strategy

A single breakpoint at **768px** separates phones from tablets, following Apple's Human Interface Guidelines and Android's Adaptive Layout guidance. This is implemented in `useResponsiveLayout` via `useWindowDimensions`, which re-evaluates on every orientation change.

```
< 768px   → phone  (1 column, modal detail)
≥ 768px   → tablet (2–3 columns, side panel detail)
```

### Phone layout

- Single-column `FlatList` of session cards
- `DateSelector` is a horizontally scrollable tab bar (compact)
- Detail opens as a `pageSheet` Modal — familiar iOS/Android pattern

### Tablet portrait layout

- Two-column session grid (using `FlatList numColumns={2}`)
- Detail panel rendered inline to the right of the list (no modal required)
- `DateSelector` + `FilterBar` remain in the header area

### Tablet landscape layout (master-detail)

- Three-pane layout: left sidebar (260px) | main content (flex 1) | detail panel (320px)
- Sidebar contains header, date selector, and filter bar — always visible without scrolling
- Session grid uses 3 columns
- This pattern matches native iOS split view and Android large-screen guidelines

### Spacing and sizing

All spacing, font sizes, and border radii are defined as constants in `src/constants/breakpoints.ts`. Nothing is hardcoded inline. This makes density adjustments (e.g. compact vs comfortable) a one-file change.

### Orientation changes

Because `useWindowDimensions` is a live hook, the layout recalculates automatically when the device rotates — no event listeners or `Dimensions.addEventListener` required. State (selected date, session, filters) is preserved across rotations because it lives in `useBooking`, not in the layout components.

---

## QA Validation Plan

### 1. Screen Reader Testing

| Scenario | iOS (VoiceOver) | Android (TalkBack) |
|----------|----------------|--------------------|
| Navigate to screen | "Book a Session" heading announced | Same |
| Swipe through date tabs | Each reads label + full date + availability | Each reads label + full date |
| Select a date | "Selected [day]" announcement fires | Same |
| Swipe through session list | Each card reads full label (title, instructor, time, spots, location) | Same |
| Tap a full session | "This session is full, disabled" state announced | Same |
| Select an available session | `selected` state announced; detail opens | Same |
| Open filters | "Filters, X active" label on button | Same |
| Toggle a filter chip | `checked` state announced | Same |

### 2. Keyboard / Switch Access Navigation

- Focus order: Header → Date tabs → Filter bar → Session list → (if tablet) Detail panel
- All interactive elements reachable via sequential focus
- No focus traps outside of Modal sheets
- Modal sheets restore focus to triggering element on close

### 3. iOS vs Android Behavior

| Area | iOS | Android |
|------|-----|---------|
| Modal presentation | `pageSheet` style (slides from bottom) | Bottom sheet (same animation) |
| Switch component | iOS native toggle | Material Design toggle |
| Haptic feedback | System haptics on selection (if wired) | System vibration |
| `accessibilityRole="tab"` | VoiceOver reads as "tab" | TalkBack reads as "tab" |

### 4. Small vs Large Screen Layout

- Phone (375px): Single column cards, compact date bar, detail in modal — verify no overflow
- Large phone (430px): Same layout, cards have more breathing room
- Tablet portrait (768px): Two-column grid + inline detail panel — verify panel doesn't collapse
- Tablet landscape (1024px): Three-pane master-detail — verify all three panes render

### 5. Orientation Changes

- Rotate phone from portrait → landscape → portrait: state (selected date, session) preserved
- Rotate tablet from portrait (2-pane) → landscape (3-pane): layout switches instantly, selected session detail visible in panel
- Rotate while Filter modal open: modal persists, no crash

### 6. Accessibility State Clarity

- Select a session: border + background change AND `selected` state in accessibility tree
- Session full: opacity reduced + `disabled` state + label says "Full"
- Filter active: button background changes + label includes active count
- Date unavailable: opacity reduced + `disabled` state + label says "no sessions available"

### 7. Interaction Consistency

- Date selection clears selected session on all platforms
- Applying a filter clears selected session
- "Clear all filters" resets all three filter dimensions simultaneously
- Booking button in detail is disabled (with label explanation) when session is full

---

## Trade-offs

| Decision | Rationale |
|----------|-----------|
| Mock data only, no real API | Assignment scope; `useSessions` is structured so replacing mock with `fetch` or SWR requires only changing the hook internals |
| No navigation library | Single-screen assignment; would add React Navigation in a real multi-screen product |
| No animation library | Transitions use system defaults (Modal slide); polished micro-animations would use `react-native-reanimated` |
| No theme/dark mode | Color tokens are centralised in `breakpoints.ts`; switching to a theme context is a one-step refactor |
| `ChipGroup` generic component not extracted to its own file | Used only in `FilterBar`; would be extracted when reused elsewhere |
| Booking action is non-functional | The "Book Session" button exists for structure; the real flow would require auth and API integration |
| Tablet breakpoint is a single value (768px) | Sufficient for this scope; a production implementation might add a third `largeTablet` class at 1024px |
