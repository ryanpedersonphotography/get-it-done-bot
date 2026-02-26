# UI Improvement Progress Tracker

This document tracks the progress of the PM Avatar Bot UI overhaul. Each phase must pass its specific **Gate Smoke Test** before moving to the next phase.

---

## Phase 1: `assistant-ui` Sidebar Integration
**Goal:** Replace the manual chat array with a robust streaming-ready chat UI.
- [ ] Install `@assistant-ui/react` and shadcn primitives.
- [ ] Configure `Thread` and `ThreadList` components in the sidebar.
- [ ] **ThreadList:** Implement create + switch thread functionality (even if mocked).
- [ ] Implement a mock `AssistantRuntime` to handle local message logic (bridge to MCP).
- [ ] Integrate the MCP status indicator into the assistant-ui header/context.

**Gate Smoke Test:**
1. Start the app via `npm start`.
2. Open the Dashboard.
3. Verify the `assistant-ui` thread renders with correct dark-mode styling.
4. **Thread Switching:** Verify you can create a new thread and switch back to an old one.
5. **Streaming:** Send a test message and verify the streaming placeholder/thinking state renders before the response.
6. Verify the "Assistant" replies (mocked response).
7. Confirm the MCP status dot is visible and updates its color (Green/Red).

---

## Phase 2: React Flow Controlled Graph
**Goal:** Transition React Flow from static constants to managed state.
- [ ] Implement `useNodesState` and `useEdgesState` hooks for a fully controlled graph.
- [ ] Wrap the graph in `ReactFlowProvider` to allow global access to graph state from toolbars or inspectors.
- [ ] Add basic node/edge editing capabilities (add node via chat command).
- [ ] Ensure node positions are persisted in the React state during the session.

**Gate Smoke Test:**
1. Open the Dashboard.
2. Drag a node to a new position.
3. Switch views or trigger a chat response.
4. Verify the node stays at its new position (state persistence check).
5. Programmatically add a node to confirm dynamic state updates work without a full re-render.

---

## Phase 3: Component Refactoring & Styling
**Goal:** Decouple `Dashboard.tsx` and move to a scalable CSS strategy.
- [ ] Extract logic into `SidebarChat.tsx`, `ProjectFlow.tsx`, and `DashboardLayout.tsx`.
- [ ] Move MCP polling logic into a custom `useMcpStatus.ts` hook.
- [ ] Replace all inline styles with CSS Modules or Tailwind CSS.
- [ ] Fix existing syntax bugs (missing colons/commas in current styles).

**Gate Smoke Test:**
1. Run `npm run typecheck` in the renderer package to ensure no prop errors.
2. Verify the visual layout is consistent across component boundaries.
3. Check Browser Console for "missing key" or "invalid style property" warnings.

---

## Phase 4: Avatar UX Ergonomics
**Goal:** Improve interaction with the floating avatar window using explicit regions.
- [ ] Define explicit `-webkit-app-region: drag` (outer circle) and `no-drag` islands (inner buttons).
- [ ] Add a clickable "Dashboard" icon/button inside the avatar circle (no-drag zone).
- [ ] Implement hover and active states for the avatar element.

**Gate Smoke Test:**
1. Drag the avatar window by its outer edge to a new screen location.
2. Click the central "Dashboard" button.
3. Verify the main dashboard window focuses/appears.
4. Confirm that clicking the button *triggers the action* instead of dragging the window.

---

## Phase 5: System Integration & Distribution Gate
**Goal:** Finalize bridge communication and verify production readiness.
- [ ] (Optional) Replace 5s polling with IPC-based event push for status.
- [ ] Conduct a full audit of the build artifacts and packaging configuration.

**Gate Smoke Test (Final Distribution Check):**
1. Run `npm run build` from the root.
2. Run `npm start`.
3. **Verify Terminal Logs:**
    - `[MCP Server STDOUT]` confirms Python process started.
    - `Scheduling next proactive check-in` confirms timer logic is active.
4. **Sleep/Resume Test:** Put the Mac to sleep, wake it, and verify logs show the proactive check-in timer rescheduling.
5. **Functional Cycle:**
    - Send a chat message.
    - Move a node on the flow.
    - Focus the dashboard via the Avatar button.
6. Verify zero errors in both the Main and Renderer dev tools consoles.
