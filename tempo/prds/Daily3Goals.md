## Feature: Daily 3 Goals (Sub-product inside 1% Better)

# 1. Feature Overview

**Daily 3 Goals** is a lightweight daily planning layer that helps users define and complete exactly **three meaningful tasks per day**.

Unlike typical to-do lists:

- Fixed to **3 tasks only**

- Each task has **intent classification**

- Focused on **clarity + completion**, not accumulation

This sits inside the same app as:\
<span data-name="point_right" data-type="emoji"><img src="https://cdn.jsdelivr.net/npm/emoji-datasource-apple/img/apple/64/1f449.png" draggable="false" loading="lazy" align="absmiddle" alt="point_right emoji"></span> 1% Better (long-term habit)

---

# 2. Positioning within App

## Relationship to Core Product

| Layer | Purpose |
| --- | --- |
| 1% Better | Build long-term consistency |
| 3 Goals | Execute today with focus |

### Key Idea

- 1% Better = “Who you’re becoming”

- 3 Goals = “What you’re doing today”

---

# 3. Goals & Success Metrics

## Goals

- Reduce daily overwhelm

- Improve completion rate of meaningful tasks

- Create a habit of intentional planning

## Metrics

**Usage**

- % users who set all 3 goals daily

- Avg goals completed per day

**Engagement**

- Daily return rate

- % users interacting with both systems (habit + goals)

**Behavioral**

- Completion rate of “high impact” task

- Reduction in skipped days

---

# 4. Core Principles

1. **Constraint creates clarity**\
   → Only 3 goals allowed

2. **Intent &gt; quantity**\
   → Each goal has meaning (not just a task)

3. **Completion &gt; planning**\
   → Focus on finishing, not listing

4. **No backlog**\
   → Daily reset (fresh start)

---

# 5. User Flow

## 5.1 Entry Point

User lands on:

- Home dashboard OR

- Dedicated “Today” tab

Prompt:\
<span data-name="point_right" data-type="emoji"><img src="https://cdn.jsdelivr.net/npm/emoji-datasource-apple/img/apple/64/1f449.png" draggable="false" loading="lazy" align="absmiddle" alt="point_right emoji"></span> “What are your 3 goals for today?”

---

## 5.2 Goal Creation

User fills 3 slots:

### Slot 1: Most Important Task

- Label: “High Impact”

- Example:

  - “Redesign landing page”

  - “Finish proposal”

---

### Slot 2: Avoided Task

- Label: “Been avoiding”

- Example:

  - “List TV on eBay”

  - “Reply to pending emails”

---

### Slot 3: Quick Win

- Label: “Quick win”

- Example:

  - “Clean desk”

  - “10-min stretch”

---

## Constraints

- Exactly 3 goals required

- Cannot add more

- Cannot leave blank after confirmation

---

## 5.3 Daily Interaction

Each goal has:

- Checkbox (complete)

- Editable text (until completed)

- Optional edit window (configurable)

---

## 5.4 Completion Flow

When checked:

- Subtle animation (satisfying but minimal)

- Locked (optional undo within short window)

---

## 5.5 End of Day

States:

- 0/3 completed

- 1/3 completed

- 2/3 completed

- 3/3 completed

---

## 5.6 Reset Behavior

At new day:

- Goals cleared

- Optional:

  - Show yesterday summary

  - Encourage reflection

---

# 6. Feature Set (MVP)

## 6.1 Goal Slots

- Fixed 3 slots

- Pre-labeled categories

---

## 6.2 Completion Tracking

- Checkbox-based completion

- Timestamp recorded

---

## 6.3 Daily Reset

- Automatic reset at midnight (user timezone)

---

## 6.4 Simple History (Optional MVP+)

- Last 7 days view

- Completion summary

---

## 6.5 Share Feature (Optional)

- “Share goals” (like screenshot export)

---

# 7. UI Requirements

## Layout (inspired by your screenshot)

- Centered prompt

- Clean dark UI

- Minimal distractions

### Sections:

1. Header

   - Date + time

2. Title

   - “What are your 3 goals for today?”

3. Goal blocks

   - 3 stacked inputs

   - Each with:

     - Icon

     - Label

     - Checkbox

     - Input text

4. Actions

   - Share

   - Delete/reset

---

# 8. Integration with 1% Better

This is where it gets interesting.

## 8.1 Soft Link

If user’s main habit is:

- Gym → suggest goal like “Workout”

- Coding → suggest “Code for 1 hour”

---

## 8.2 Reinforcement

If user completes:

- Habit + all 3 goals

Show:\
<span data-name="point_right" data-type="emoji"><img src="https://cdn.jsdelivr.net/npm/emoji-datasource-apple/img/apple/64/1f449.png" draggable="false" loading="lazy" align="absmiddle" alt="point_right emoji"></span> “Perfect day”

---

## 8.3 Miss Behavior

Even if:

- Habit streak breaks

Goals still function independently

---

# 9. Data Model

### DailyGoals

- id

- user_id

- date

- goal_1_text

- goal_1_completed

- goal_2_text

- goal_2_completed

- goal_3_text

- goal_3_completed

---

### CompletionMeta

- goal_id

- completed_at

---

# 10. Edge Cases

- User sets only 1–2 goals → blocked

- User edits after completion → restricted

- Timezone change → respect local time

- Missed day → no carry forward

---

# 11. Tech Considerations

## Frontend

- Shared with main app (React Native / Expo)

## Storage

- Local-first (fast UX)

- Sync to backend later

## Notifications

- Morning: “Set your 3 goals”

- Evening: “You have X left”

---

# 12. Future Enhancements

## Phase 2

- Streak for “perfect days”

- Weekly review

## Phase 3

- AI suggestions for goals

- Smart categorization

## Phase 4

- Social accountability

- Public daily goals

---

# 13. MVP Definition

You ship:

- 3 fixed goal inputs

- Checkbox completion

- Daily reset

- Basic UI

- Optional share

No:

- AI

- Social

- Advanced analytics

---

# 14. Product Philosophy

This is not a task manager.

It’s:\
“A daily focus constraint system”