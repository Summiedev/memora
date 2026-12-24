# Memora interaction and illustration direction

**Status:** Approved direction. The selected tactile interactions are being implemented with shared visual, touch, keyboard, and reduced-motion behavior.

## What the codebase already contains

The frontend uses React, Framer Motion, Lucide, Tailwind, and a custom landing-page stylesheet. It already has a useful basis for Memora: a book-and-keepsake illustration, pastel violet/rose/blue/teal colors, paper-like memory cards, a capsule wizard, mood selection, a calendar, group diaries, and a Friends chat.

The current UI still prints decorative Unicode emoji in several places. The scan found them in `DiaryEntryForm`, `DiaryCard`, `MemoryModal`, `MoodPromptModal`, `CreateCapsuleForm`, `CapsuleCard`, `DashboardCaraousel`, `DashboardMiniCapsuleCard`, `StreakCard`, `RecentMemories`, `OnThisDay`, `photoAlbumCard`, `PhotoAlbumForm`, `CapsulesListPage`, `Navbar_main`, `ProfileDropdown`, `GroupDiary`, `PasswordChange`, and `FriendsPage`. Some are labels and headings, some are empty-state decoration, and some are the actual mood or group-cover choices. Those are all user-visible replacement targets.

The chat in `FriendsPage` has real features worth styling: friend selection, messages, typing status, capsule and memory sharing, a memory picker, a capsule picker, and a no-friend-selected state. The new design should work with those features instead of adding reactions or other chat features that do not exist.

User-authored text is different from interface decoration. A person may have typed an emoji into an old diary entry or chat message. Preserve that text as their content; do not silently rewrite it. The application itself should stop adding emoji to labels, messages, empty states, errors, buttons, and illustrations.

## Art direction: a cheerful keepsake drawer

Memora should feel like a cheerful personal collection of notes, photos, and saved moments: sweet, slightly quirky, and still easy to use every day. Give the product more charm than the current plain icon-and-card treatment, but make every illustration belong to the memory-book world. Use dog-eared pages, rounded photo corners, tiny flower sprigs, book ribbons, capsule seals, and soft hand-drawn marks. Keep the doodles authored for Memora; do not use emoji glyphs, stock stickers, random clip art, or a generic waving mascot.

Keep the existing pastel palette and type system. Let violet and rose carry the main linework, with soft blue, jade, and warm off-white as supporting colors. Keep Quicksand and the existing display type. Give the drawings a friendly pen-and-paper quality: rounded line caps, a little asymmetry, two or three soft fills, and one consistent outline weight. A few tiny stitched marks or a visible washi-like paper tab can add texture on a keepsake surface; do not use them as a repeated border pattern. Gradients stay in the existing large surfaces and are not added inside every illustration.

Use one tiny custom **page-moth** as Memora's signature detail. It is a simple moth assembled from bookmark-shaped wings and a little folded-page body, drawn in violet and rose. It may appear in one empty state and one successful-save acknowledgement, where it gives one brief wing tuck or blink. It does not hover around the dashboard, follow the cursor, or become a reaction mascot in every view. This gives the product a memorable cute moment while keeping the rest of the interface about the user's memories.

Use three related frame treatments, only where they help explain the content:

- **Diary leaf:** a quiet paper edge with one folded corner and a thin ruled margin for written memories.
- **Photo mount:** an off-white mat with a narrow caption strip for actual photo content, not a frame around every thumbnail.
- **Capsule label:** a small paper tab and seal mark for locked, shared, or saved capsule states.
- **Chat keepsake:** shared memories and capsules use a small clipped photo mount or folded diary leaf inside the bubble, with one tiny drawn tab to identify what was shared.

The shapes can be slightly irregular, but the text baseline, hit targets, and layout remain aligned. Let the frames feel collectable through small differences in corner treatment and tab placement, while keeping the grid rhythm consistent. A frame is visual hierarchy, not a control. Use one decorative framing detail per surface at most; do not put a scrapbook collage behind forms or wrap every card in the same thick cute border.

## Interaction rules

- Make hover decoration available only where hover exists. It must not be needed to discover an action or read important information.
- Mirror a meaningful hover state on keyboard focus. On touch, retain clear selected states and visible secondary actions; do not emulate hover-only popups.
- Keep small motion short: about 120-220 ms for hover and navigation, and no more than about 350 ms for meaningful success feedback. Keep reading text still.
- Prefer opacity, color, and small transforms. Avoid pointer-following previews, large parallax, animated blur, and full-list stagger.
- When hover or focus reveals additional content, keep it visible while the pointer can reach it, make it dismissible where it covers content, and keep it present until the trigger is removed or it is dismissed.
- Respect reduced-motion preference: remove travel, rotation, spring overshoot, and repeated drawing. Keep the state change immediate or use a brief opacity change.
- Illustrations that only decorate a control are hidden from assistive technology. The control keeps a useful text label.

## Core proposals

### 1. Remove decorative emoji and establish the authored illustration set

- **Component or screen:** All visible UI listed in the codebase scan; shared assets for moods, memory types, group diary covers, empty states, capsule states, notification emptiness, and chat sharing.
- **Trigger:** A screen or state that currently renders a decorative emoji, emoji picker, or emoji-based mood/cover option.
- **Movement or change:** Replace each emoji with either an existing Lucide icon for a plain utility action or a small authored Memora SVG for expressive keepsake states. Keep each illustration tied to a real meaning. Build a small reusable set: open diary, photo stack, sealed/open capsule, calendar page, notification envelope, book/share card, and seven simple mood faces. Mood faces use the same line and fill style and retain the existing visible mood names. Group cover choices use a few drawn category stamps (friends, couple, school, family, custom) rather than a row of emoji. Retire emoji as a rendered choice in new UI. Map legacy `coverEmoji` and stored mood values to the matching illustration so old records still display correctly. Keep user-authored message and diary text intact.
- **Intended result:** The product feels illustrated by one designer, not assembled from platform emoji with inconsistent styles.
- **Touch:** Static illustration accompanies the same existing tap target; no interaction depends on hover.
- **Keyboard:** Existing control semantics and labels remain; mood options retain their text labels and keyboard selection. Decorative SVG has `aria-hidden="true"`.
- **Reduced motion:** Show the complete illustration immediately; any optional line draw is omitted.
- **Precedent or status:** SVG icon systems and named choices are documented web patterns. The specific Memora drawings are custom assets, not a stock illustration pack.
- **Complexity and performance:** Medium. Build a compact inline SVG/icon component set and map existing values in one place. Do not add a raster illustration pack, animation library, or runtime SVG filter.

### 2. Make memory and capsule cards feel like handled paper

- **Component or screen:** `DiaryCard`, `PhotoAlbumCard`, `CapsuleCard`, `DashboardMiniCapsuleCard`, and the capsule/memory lists.
- **Trigger:** Fine-pointer hover or keyboard focus within a card; existing click/tap opens or selects it.
- **Movement or change:** On a fine pointer, lift the card by at most 2 px. A diary leaf may reveal its folded corner; the selected photo can zoom within its existing crop by at most 1.02. A capsule label settles into place when the capsule is selected or unlocked. Secondary actions reveal with opacity and a 2-3 px rise. Keep titles, dates, descriptions, and status text still. Do not apply tilt to every card in a dense grid.
- **Intended result:** Cards feel touchable while remaining calm, readable, and recognizably part of a journal.
- **Touch:** No tilt or hover-only content. Actions remain visible or available from the current tap interaction with at least the existing touch target.
- **Keyboard:** Focus within a card reveals the same secondary actions and paper-corner detail; all icon-only actions have accessible names and a visible focus ring.
- **Reduced motion:** No lift, scale, or corner travel; use a quick color or opacity state.
- **Precedent or status:** Focus/hover action reveal and short transform transitions are documented patterns. Pointer tilt is experimental and is excluded from the first implementation.
- **Complexity and performance:** Low. CSS transforms and opacity on the hovered card only. Avoid pointer coordinates and layout animation on a whole card list.

### 3. Give Friends chat a warm, clear visual voice

- **Component or screen:** `FriendsPage`, friend rows, message bubbles, `MemoryBubble`, `CapsulePicker`, `MemoryPicker`, composer, typing indicator, and no-selection/empty states.
- **Trigger:** Hover/focus on a friend row or share button; message arrival; user opens a picker or sends a message; typing status becomes active.
- **Movement or change:** Keep the chat canvas light and quiet. Give the selected friend row a narrow paper-tab marker and a clear selected background. Incoming and outgoing bubbles use restrained lavender and rose surfaces with small, consistent tails; message text does not move. Hover/focus can tint a row or lift a share button by 1-2 px. The send icon makes a tiny forward settle on hover and a quick press response on activation. Shared memories and capsules appear as compact diary-leaf/photo-mount/capsule-label previews with one calm border, not as emoji placeholders. Picker tabs use one moving underline. The no-friend state uses a small open-letter illustration, and a picker with no items uses a relevant book or photo illustration. Keep typing feedback short and announce it as text; do not bounce three dots forever. Do not introduce reactions, decorative message stickers, or new chat features.
- **Intended result:** The chat reads as two people sharing moments from the same keepsake product, not as a separate generic messenger theme.
- **Touch:** Selection and picker controls remain direct taps. No preview or action exists only on hover. The composer and send button remain easy to use at narrow widths.
- **Keyboard:** Friend rows and picker tabs retain normal focus/selection semantics; focus shows the same tab/action cue as hover. The composer and send action remain native controls. Any revealed content remains reachable and does not disappear as the pointer or focus moves into it.
- **Reduced motion:** Replace movement with immediate selection color/underline changes; stop typing-dot movement while keeping the textual typing status available.
- **Precedent or status:** Selected navigation, focus-visible states, and transient message feedback are documented interaction patterns. The drawn bubble tails and chat-specific paper details are Memora visual choices.
- **Complexity and performance:** Medium. Most styling is CSS. Reuse one small preview-card component for memory and capsule shares; do not add a chat animation package or animate every message in a long thread.

### 4. Refine navigation, tabs, and ordinary controls

- **Component or screen:** `HomeNav`, `Navbar_main`, `MobileBottomNav`, profile tabs, capsule wizard controls, search and share picker tabs, and buttons throughout the app.
- **Trigger:** Route becomes active; hover/focus enters a link; a tab changes; a button is pressed.
- **Movement or change:** Keep the active route marker as a shared underline or short paper tab. Draw link underlines from the text edge. Let a relevant Lucide icon make one restrained 2-4 degree turn or 1.03 scale settle. Buttons press in by a small amount and return; their labels do not roll away. Tabs move one narrow indicator under the new selection. Add the paper motifs only to primary entry points, not every utility button.
- **Intended result:** The interface feels responsive without making every control perform a trick.
- **Touch:** Tap gets the same selected/pressed confirmation; hover is unnecessary.
- **Keyboard:** Native links and buttons retain focus order and visible focus. Tab selection uses the appropriate selected state and keyboard pattern.
- **Reduced motion:** Switch state immediately or use opacity/color only.
- **Precedent or status:** Shared indicators and short button feedback are documented patterns and are already present in parts of Memora. Icon-specific timing is a Memora design choice.
- **Complexity and performance:** Low. Prefer CSS for simple interactions and existing Framer Motion layout IDs for the active indicator. Avoid magnetic pointer tracking.

### 5. Make mood and group choices expressive without emoji

- **Component or screen:** `MoodPromptModal`, `MoodTracker`, `DiaryEntryForm`, `CreateCapsuleForm` mood/feeling choices, and `GroupDiary` type/cover choices.
- **Trigger:** User focuses or selects an existing mood or group type.
- **Movement or change:** Replace the emoji face with a small hand-drawn face made from simple paths and shapes, alongside the existing mood name. Give only the selected option a short 1-2 px spring settle, colored outline, and non-color selection mark. Group categories get their own small object stamps: a linked pair of pages for friends, a shared bookmark for couple, a school notebook for school, a home-shaped page tab for family, and a blank label for custom. Avoid humanoid characters and expressive mascot faces.
- **Intended result:** Emotion is readable and personal, but the interface does not depend on platform-specific emoji rendering.
- **Touch:** Tap selects exactly as it does now; selected state is visible without hover.
- **Keyboard:** Keep the existing mood and group names as accessible labels and preserve radio/selected control behavior. Selection must be clear without color or movement.
- **Reduced motion:** No spring or drawing; update the selected state immediately.
- **Precedent or status:** Named selectable controls and SVG state icons are documented patterns. The face drawings are original Memora assets.
- **Complexity and performance:** Medium. Reuse one SVG face component with five mood expressions and a limited group-stamp set; do not introduce an illustration dependency.

### 6. Replace empty, loading, validation, and success decoration

- **Component or screen:** Dashboard, memory and capsule lists, `OnThisDay`, notifications, `GroupDiary`, auth/reset forms, capsule creation, photo upload, profile save, and chat pickers.
- **Trigger:** A real empty/loading/error/success state. Success only follows a successful API response; loading motion ends when loading ends.
- **Movement or change:** Use a small context-specific drawn object (closed book, photo corner, calendar leaf, sealed capsule, or envelope) beside concise existing copy. Use one short line draw for a new empty state if appropriate. In form validation, use a small consistent outline icon and field-level message, not warning emoji. Save and upload controls change their text/icon after success; keep actual progress tied to upload/request state. Use the existing loader while a request is pending, and stop it immediately when the request finishes.
- **Intended result:** Every state feels part of Memora without turning empty areas into a poster or implying success before it happens.
- **Touch:** Same state feedback, no hover dependency.
- **Keyboard:** Status is conveyed in text and a polite live region where needed. Decorative asset is hidden from assistive technology.
- **Reduced motion:** Static illustration and immediate state change.
- **Precedent or status:** Skeletons, live status messages, and inline validation are documented patterns. The tiny line-art assets are custom.
- **Complexity and performance:** Low to medium. Reuse a handful of SVG components; no large Lottie, heavy filter, or extra animation library.

### 7. Continue the capsule, calendar, and memory transitions

- **Component or screen:** `CreateCapsuleForm`, `MemoryCalendar`, `MemoryModal`, `ViewCapsuleModal`, and capsule unlock status.
- **Trigger:** A valid wizard step change; date selection/month change; open or close a memory; actual scheduled unlock.
- **Movement or change:** Keep the wizard's brief direction-aware content transition and progress indicator. Let the calendar marker move only for the selected day; the selected-day memory panel opens in place. Memory modal enters/exits quickly and crossfades photos. A capsule may change from sealed stamp to open stamp only when its real unlock date is reached. Use a diary leaf or photo mount in the view to make the relationship between a list item and the opened memory clear; do not force a full-screen shared-element animation when the source cannot be matched reliably.
- **Intended result:** Users understand what changed and where they are without waiting for transitions.
- **Touch:** All transitions follow the same tap actions and do not block scroll or form input.
- **Keyboard:** Existing dialog escape/focus behavior remains. Calendar dates and wizard steps announce state through text, not movement alone.
- **Reduced motion:** State swaps immediately or crossfades briefly; no directional travel or unlock flip.
- **Precedent or status:** Calendar paging, modal transitions, wizard steps, and actual lock state exist already. A small local transition is documented; a shared-element modal transition is experimental until source identity is reliable.
- **Complexity and performance:** Low for local transitions; medium for shared-element identity and unlock lifecycle. Use the existing stack and avoid layout-wide choreography.

## Personality proposals

### 8. Let a few keepsake edges come alive on hover

- **Component or screen:** Memory cards, photo-album cards, capsule cards, landing-page postcard, and the chat's shared-memory/capsule previews.
- **Trigger:** Hover on a fine pointer or focus within an actionable card. Existing tap/click behavior stays unchanged.
- **Movement or change:** A framed photo lifts by 2 px and eases to a nearly level angle; its image enlarges slightly inside the crop. A diary corner folds up by a few pixels. A capsule's paper seal turns once by about 6 degrees. A chat keepsake preview nudges its paper tab into view. Each card gets only the detail that suits its content, and only one detail moves at a time. Keep the copy still.
- **Intended result:** A gentle, tactile “I picked this up” feeling, with enough variation to make the memories feel collected rather than generated from one flat template.
- **Touch:** No hover-only affordance. The existing tap target remains clear; a short pressed state supplies the tactile response.
- **Keyboard:** Focus within the actionable card shows the same paper-edge cue and reveals its existing actions.
- **Reduced motion:** No tilt or travel; use a small border, shadow, or color change.
- **Precedent or status:** Hover and focus states are documented patterns. The page-corner and seal drawings are Memora-specific.
- **Complexity and performance:** Low. Use CSS transforms, a pseudo-element, and one small SVG detail. Avoid pointer-following highlights and whole-grid animation.

### 9. Give the page-moth two meaningful moments

- **Component or screen:** One selected empty state and one successful save state, shared by memory, photo, capsule, or chat sharing only where appropriate.
- **Trigger:** An actual empty result appears, or a save request succeeds.
- **Movement or change:** The little page-moth peeks out from behind a paper edge in an empty state. After a real save, it tucks its wings once beside the completed button. Use a short line reveal or single wing movement; do not animate both moments at once or repeat while idle.
- **Intended result:** Give Memora a recognizable, kind personality that feels like a tiny library helper rather than generic SaaS decoration.
- **Touch:** The empty illustration stays still; success acknowledgement plays after the same tap-driven save.
- **Keyboard:** Same success acknowledgement after keyboard submission; button text and status remain the main feedback. Illustration is decorative and hidden from assistive technology.
- **Reduced motion:** Show the complete still illustration and switch the button label immediately.
- **Precedent or status:** The helper is an original Memora asset with no third-party mascot precedent. The single short state change follows established interaction-feedback practice.
- **Complexity and performance:** Medium. One lightweight SVG with two variants; no Lottie, sprite sheet, blinking loop, or additional dependency.

### 10. Make group diaries feel like a tiny shared scrapbook

- **Component or screen:** `GroupDiary` creation/viewer and group entries shown on dashboard and memories screens.
- **Trigger:** A group type is selected, a group is opened, or a group entry is successfully posted.
- **Movement or change:** Present the existing group categories as a small set of illustrated cover stamps. On selection, the chosen stamp settles into a page tab; the selected group cover can show a small botanical corner or school notebook mark based on its existing category. A newly posted entry appears with a quick opacity and 3 px rise, not a cascade of animated cards. Use the same rounded paper language as chat shared-memory previews.
- **Intended result:** Shared diaries feel like a fun collection made by real people, while staying visually related to private memories.
- **Touch:** Category stamp selects on tap; group entry opens and posts with no hover dependency.
- **Keyboard:** Category options retain named labels and keyboard selection; success is announced in text.
- **Reduced motion:** Selection changes immediately; new entry appears without travel.
- **Precedent or status:** Selected-state feedback and short list insertion are documented patterns. Category cover drawings are custom to Memora.
- **Complexity and performance:** Medium. Reuse group-stamp SVGs and a single entry entrance; preserve existing API values and map legacy `coverEmoji` values to their drawn category.

## Haptic identity and gestures

Memora's tactile identity should come from a clear visual response first: paper-like controls press in, selected keepsakes settle, and successful saves receive a brief drawn acknowledgement. Device vibration is an optional extra, never the only confirmation. The browser Vibration API is not consistently available, and Apple’s native haptic guidance does not imply equivalent control from a web page. Call it only from a deliberate user action, feature-detect it, and let unsupported devices continue normally.

### Core: a quiet press and release language

- **Component or screen:** Primary buttons, mood choices, bookmark/favourite controls where present, and actionable memory/capsule cards.
- **Trigger:** Pointer press and release, keyboard activation, or a successful selection.
- **Movement or change:** Pressed controls move down by at most 1–2 px and compress slightly; release returns with one short, damped settle. Selected controls gain a clear paper-tab/check treatment. Do not animate every child or add hover-only actions.
- **Intended visual result:** Controls feel like a small paper object being touched, with one consistent response across the app.
- **Touch:** Use the same press response on tap. Vibration is optional, short, and limited to meaningful selection or confirmed save; never vibrate on hover or pointer movement.
- **Keyboard:** Enter/Space activation produces the same selected/success state; visible focus remains clear. The state change and accessible label communicate completion without relying on motion or vibration.
- **Reduced motion:** Remove travel, compression, and spring; change color, border, and selected mark immediately.
- **Precedent or status:** Press feedback and clear selected states are established interface patterns. Web vibration is a best-effort enhancement with device/browser-dependent behavior, not a guaranteed haptic channel.
- **Implementation complexity and performance:** Low. Prefer CSS transforms and existing motion utilities; one feature-detected helper if vibration is adopted. No global listeners or continuous animation.

### Core: mood choice settles into place

- **Component or screen:** `MoodPromptModal` and its existing mood options.
- **Trigger:** The user selects a mood; completion is confirmed only after the existing save request succeeds.
- **Movement or change:** The selected mood tile gets a brief scale-and-settle response and a small hand-drawn selection mark. On successful save, show the existing confirmation state with a concise visual acknowledgement. Keep the other options still.
- **Intended visual result:** A meaningful check-in feels deliberate and reassuring, rather than like a generic button click.
- **Touch:** Select by tap; an optional very short vibration may accompany the committed selection on supported devices.
- **Keyboard:** Existing option semantics and keyboard activation select the same mood; announce the saved result in text.
- **Reduced motion:** Apply the selected mark and confirmation immediately with no spring or flourish.
- **Precedent or status:** Selected-state feedback is a documented web interaction pattern; the Memora mood mark and its motion are custom art direction.
- **Implementation complexity and performance:** Low to medium. Animate one tile and one small SVG only. Do not add sound or a repeated loop.

### Personality: swipe between photos inside an open album

- **Component or screen:** `MemoryModal` when viewing an existing photo album with more than one image.
- **Trigger:** A deliberate horizontal swipe across the main image area.
- **Movement or change:** Advance to the adjacent image with a short crossfade and update the existing active thumbnail. Keep the gesture local to the image area; use a modest distance threshold and ignore mostly vertical movement.
- **Intended visual result:** Browsing an album feels like turning to the next photo while the surrounding memory stays anchored.
- **Touch:** Swipe left/right. Preserve vertical page scrolling and keep the existing thumbnail taps as an alternative; show a small current/total count if needed so position is clear.
- **Keyboard:** Provide previous/next buttons with accessible names and/or retain focusable thumbnail buttons; left/right keys may work while focus is inside the gallery. Swiping is never the only way to change photos.
- **Reduced motion:** Swap the image immediately or use a brief opacity change without directional travel.
- **Precedent or status:** Horizontal photo navigation is a familiar gallery pattern. The specific transition is a restrained Memora treatment.
- **Implementation complexity and performance:** Medium. Keep gesture tracking local, use `touch-action: pan-y`, avoid blocking vertical scroll, and handle pointer cancellation. No gesture library is needed.

### Personality: save acknowledgement lands on the paper

- **Component or screen:** Existing save controls in `MemoryModal` and check-in completion after successful persistence.
- **Trigger:** The server confirms the save; never trigger success motion when a request starts or fails.
- **Movement or change:** The label changes to the existing completed state, a small stitched check draws in once, and the button settles by a few pixels. Optionally pair the completed state with one short vibration where supported.
- **Intended visual result:** The user can tell the memory is safely saved, with a small keepsake-like flourish that does not interrupt the task.
- **Touch:** Same confirmation after tap; vibration is optional and not required to understand success.
- **Keyboard:** Same completion state and a polite status announcement.
- **Reduced motion:** Show the completed label and check immediately; omit drawing and settle.
- **Precedent or status:** Success feedback tied to a completed action is a documented interaction principle. The stitched check is a custom Memora detail.
- **Implementation complexity and performance:** Low. Reuse one small SVG and existing save state; no timer should outlast the actual result.

### Experimental: richer drag gestures

Do not add swipe-to-delete, drag-to-reorder, or long-press action discovery to diary entries, capsules, or chat. Those actions are destructive or hard to discover, and the current screens already expose ordinary controls. Revisit only if a concrete product need appears; any drag action would need a visible single-pointer alternative, keyboard route, cancellation path, and a touch prototype.

## Empty states with character

Empty screens should feel like a small page in Memora's keepsake book, not a reusable alert dropped into every route. Every state answers three things in this order: what is missing, why this view is empty, and what the person can do next. Keep the illustration small and specific to the content. Reserve the page-moth for first-use or gentle encouragement; a search miss gets a search drawing, and a completed inbox can simply say it is caught up. Empty, loading, and failure states stay distinct.

### Core: first memory and capsule states

- **Component or screen:** `MemoriesPageList` when no diary/photo memories exist; Dashboard and `CapsulesListPage` when the user has no capsules.
- **Trigger:** A successful data load confirms there are zero items. Never show this state while the request is still loading or after a request error.
- **Movement or change:** A small open diary leaf or capsule label sits on a pale paper mat. The page-moth peeks from one edge with one short settle. A plain-language heading is followed by a sentence naming what belongs here and one direct create action.
- **Intended visual result:** First use feels welcoming and personal while making the next step obvious.
- **Touch:** Create action is a visible full-size button; no hover reveal.
- **Keyboard:** Button has an explicit action label, visible focus, and normal Enter/Space activation. Illustration is hidden from assistive technology.
- **Reduced motion:** Show the full illustration immediately; no entrance travel or repeated character motion.
- **Precedent or status:** Contextual empty states that explain the situation and offer the next useful action are documented design-system patterns. Page-moth and keepsake drawings are Memora-specific.
- **Implementation complexity and performance:** Low to medium. Reuse a small inline SVG and shared component; keep each message and action specific to its route.

### Core: filtered and search-empty states

- **Component or screen:** Capsule search/filter results and any future memory search results already represented by a real filter.
- **Trigger:** A completed filter operation returns no matching items.
- **Movement or change:** Use a still magnifying-glass-on-paper drawing, explain that the current query/filter has no matches, and offer “Clear search” or “Reset filters” only when that control actually exists. Do not show a create-memory prompt that ignores the user's filter.
- **Intended visual result:** The user understands that content was searched and can quickly recover.
- **Touch:** Clear/reset remains a visible button near the message.
- **Keyboard:** Same button is focusable and named for the action; filter controls keep their entered values until the user clears them.
- **Reduced motion:** Static illustration and immediate message change.
- **Precedent or status:** Distinguishing a completed no-results state from an unconfigured first-use state is documented guidance. Memora's paper search illustration is custom.
- **Implementation complexity and performance:** Low. Reuse the component with a `search` kind; no new interaction code.

### Personality: a quiet self-chat and friends empty state

- **Component or screen:** Friends message list when there are no friend results or no conversation is selected.
- **Trigger:** The friends request completes with no confirmed friends, or the user has not selected a conversation.
- **Movement or change:** A small folded note with two hand-drawn speech lines appears beside one brief explanation. If the personal chat is available, keep it visible as the primary destination; do not suggest adding friends as the only path.
- **Intended visual result:** The messaging area remains warm and usable for people who want to write privately, while still explaining how shared conversations begin.
- **Touch:** Search and personal-chat actions remain visible and tappable.
- **Keyboard:** Search field and conversation buttons retain their labels and tab order; the empty illustration is decorative.
- **Reduced motion:** Static note illustration.
- **Precedent or status:** In-context help and a relevant next step are documented empty-state patterns. The folded note is custom Memora artwork.
- **Implementation complexity and performance:** Low. Reuse existing chat layout and a single SVG; do not create a separate mascot animation.

## Navigation integrity

- Keep each visible route link mapped to a declared route in `App.jsx`; use React Router links for in-app destinations so page state and active indicators stay in sync.
- Keep settings as a real `/profile` page, not a second nested navigation shell inside a modal. The account menu closes after navigation.
- Keep the landing page section links paired with real section IDs (`how-it-works`, `inside`, `shared`); mobile links also close the menu after selection.
- Preserve a visible selected state and `aria-current="page"` for primary desktop/mobile navigation. Icon-only notification and account controls need accessible names and expanded state.
- **Touch:** Navigation targets remain comfortable tap targets and no destination depends on hover.
- **Keyboard:** Use native links for destinations, buttons for toggles, visible focus, Escape to close popovers, and a meaningful tab order. Do not simulate link behavior with clickable `div`s.
- **Reduced motion:** Active indicators switch without spring travel; menu expansion becomes a quick opacity change.
- **Precedent or status:** Native link/button semantics and clear current-page state follow WAI accessibility guidance. The soft moving indicator is a documented web pattern; route destinations are product-specific.
- **Implementation complexity and performance:** Low. Audit the shared navbar and route registry together; no library is needed.

## Experimental, only if a prototype earns its place

### One card-only pointer tilt test

- **Component or screen:** One `DiaryCard` on the memory archive, not all cards and not the chat thread.
- **Trigger:** Fine-pointer movement while the pointer is over that single card.
- **Movement or change:** At most 1 degree of tilt and 2 px of highlight movement, with a fast reset on pointer leave. Keep all content fixed and readable.
- **Intended result:** Test whether the diary leaf feels handled enough to justify pointer-specific work.
- **Touch:** No pointer tilt; the card works normally by tap.
- **Keyboard:** Focus gives a static paper-edge treatment and exposes actions; no simulated tilt.
- **Reduced motion:** Disabled.
- **Precedent or status:** Experimental. Pointer-reactive card tilts are a known web pattern, but there is no product evidence that Memora needs this effect.
- **Complexity and performance:** Medium. Requires local pointer state and careful paint limits; drop it if it causes jank, distracts from text, or fails to feel useful.

Do not implement this experiment by default. No pointer trail, pointer-following thumbnails, magnetic buttons, animated image masks, 3D card stacks, endless loops, ambient particles, or global parallax are proposed.

## Research notes

- Motion's React documentation describes `whileHover` as a hover gesture and warns about sticky emulated hover behavior on touch when relying on CSS `:hover`. This supports limiting hover-only decoration to fine pointers and keeping tap behavior direct: [Motion for React: Hover animation](https://motion.dev/docs/react-hover-animation).
- W3C guidance for content revealed by hover or keyboard focus requires it to be dismissible, hoverable, and persistent while needed. This informs the chat picker and card-action reveal rules: [Understanding WCAG 2.2, SC 1.4.13](https://www.w3.org/WAI/WCAG22/Understanding/content-on-hover-or-focus).
- W3C explains that non-essential interaction animation should be disableable and that reduced-motion preferences are an appropriate way to reduce vestibular triggers. This informs the reduced-motion alternatives above: [Understanding WCAG 2.1, SC 2.3.3](https://www.w3.org/WAI/WCAG21/Understanding/animation-from-interactions).
- MDN documents `prefers-reduced-motion` and the `hover` media feature as browser capabilities for adapting motion and hover treatment to the user's device: [MDN: prefers-reduced-motion](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/At-rules/%40media/prefers-reduced-motion), [MDN: media queries](https://developer.mozilla.org/en-US/docs/Web/CSS/Guides/Media_queries/Using).
- MDN says the Vibration API has limited availability, may do nothing on unsupported devices, and is constrained by user activation and device support. Treat it as optional feedback, not a product requirement: [MDN: `Navigator.vibrate()`](https://developer.mozilla.org/en-US/docs/Web/API/Navigator/vibrate).
- Pointer Events provide a unified input model for mouse, pen, and touch, including cancellation behavior; `touch-action` lets the browser retain native scrolling while a local horizontal gesture is recognized: [MDN: Pointer events](https://developer.mozilla.org/en-US/docs/Web/API/Pointer_events), [MDN: `touch-action`](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/touch-action).
- Apple’s HIG recommends matching haptics to meaningful visual/action changes. This is native-platform guidance; the web vibration API cannot promise the same semantic haptic styles: [Apple Human Interface Guidelines: Playing haptics](https://developer.apple.com/design/human-interface-guidelines/playing-haptics).
- Material guidance for cards stresses a single-pointer alternative to swipe or drag actions. Memora keeps thumbnails and explicit controls available alongside gestures: [Material Design: Cards accessibility](https://m3.material.io/components/cards/accessibility).
- NN/g recommends using empty states to explain what is happening and help people proceed, rather than leaving a blank or misleading container: [NN/g: Designing Empty States in Complex Applications](https://www.nngroup.com/articles/empty-state-interface-design/).
- The Intelligence Community Design System recommends contextual next steps, differentiates positive empty states from errors, and describes a useful empty state as illustration, title, supporting text, and interaction: [IC Design System: Empty state](https://design.sis.gov.uk/components/feedback-progress/empty-state/).
- Carbon Design System distinguishes first-use, no-results, and completed states, and recommends messages that explain the situation and available recovery: [Carbon: Empty states](https://www.carbondesignsystem.com/building-blocks/core/patterns/empty-states).
- WAI says link purpose should be clear and focus order should be meaningful, supporting real route links and explicit active/navigation semantics: [WAI: Accessibility Principles](https://www.w3.org/WAI/fundamentals/accessibility-principles/).

## Implementation sequence

1. Replace rendered emoji with the compact authored SVG/icon system and preserve legacy mood/group values.
2. Give the chat share previews, friend selection, and empty states the new paper language.
3. Refine memory/capsule card hover and keyboard-focus states, then tune navigation and buttons.
4. Add the core press language and mood/save acknowledgement; prototype album swipe with vertical-scroll and keyboard alternatives.
5. Apply the shared illustrations and state feedback to the remaining dashboard, profile, auth, and empty/loading screens.
6. Review the single-card pointer-tilt experiment separately; omit it unless it improves the product in a real browser and on touch/keyboard variants.

This is Memora's living implementation guide for its approved visual and interaction direction. Ideas marked Experimental stay prototypes until separately adopted.
