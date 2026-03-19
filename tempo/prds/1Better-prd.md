## Product: 1% Better

## Type: Discipline-first habit app (mobile + desktop later)

---

# 1. Product Overview

**1% Better** is a single-goal habit tracking app that enforces consistency through proof-based check-ins and strict consequences.

Unlike traditional habit apps, users:

- Commit to **one goal only**

- Must **submit proof daily**

- Lose all progress if they miss **2 consecutive days**

The product is designed to:

- Eliminate decision fatigue

- Prevent fake progress

- Build real discipline through loss aversion and visual compounding

---

# 2. Goals & Success Metrics

## Primary Goal

Help users build consistency in one meaningful habit over long periods.

## Success Metrics

**Activation**

- % of users who select a goal within first session

- % of users completing Day 1 check-in

**Engagement**

- Daily Active Users (DAU)

- Avg streak length

- % of users submitting proof daily

**Retention**

- Day 7 retention

- Day 30 retention

- % of users restarting after streak reset

**Behavioral**

- Reduction in missed check-ins after Day 5

- Increase in streak lengths over time

---

# 3. Target Users

## Primary

- People who have failed habit apps before

- Overthinkers with too many goals

- Early professionals (18–35) trying to build discipline

## Secondary

- Fitness beginners

- Creators / coders building consistency

- Students preparing for exams

---

# 4. Core Product Principles

1. **Single focus only**\
   → No multi-habit tracking

2. **Proof over intent**\
   → No “I did it” buttons without validation

3. **Loss &gt; reward**\
   → Fear of losing streak drives behavior

4. **Visible compounding**\
   → Show progress as growth, not just numbers

---

# 5. User Flow

## 5.1 Onboarding

**Screen 1: Intro**

- Headline: “Get 1% better at one thing”

- CTA: Start

**Screen 2: Goal Selection**

- Options:

  - Gym

  - Coding

  - Reading

  - Meditation

  - Custom input

**Constraint:**

- Only one goal selectable

- Clear warning:\
  “You can’t easily change this later”

**Screen 3: Commitment**

- Confirmation:\
  “You are committing to: \[Goal\]”

- CTA: Lock Goal

---

## 5.2 Daily Flow

**Home Screen**

- Current streak

- Today’s status:

  - Pending / Completed / Missed

- CTA: Submit Proof

---

## 5.3 Proof Submission

Depending on goal type:

### Generic (MVP)

- Upload image

- Start timer (manual)

- Add note (optional)

### Future (Goal-aware)

- Gym → photo / workout log

- Coding → GitHub API integration

- Reading → timer / pages input

---

## 5.4 Check-in Logic

- User submits proof → marked “complete”

- Timestamp stored

- Cannot submit twice for same day

---

## 5.5 Streak System

- +1 streak for each valid day

- If user misses:

  - Day 1 missed → warning

  - Day 2 missed → streak reset to 0

---

## 5.6 Reset Experience

When reset happens:

- Full-screen interruption

- Message:\
  “You missed 2 days. Your streak is gone.”

- Show:

  - Previous streak

  - Option: Restart

---

## 5.7 Progress Visualization

**Compounding Graph**

- X-axis: days

- Y-axis: cumulative effort

Curve shows:

- Exponential growth illusion

---

# 6. Features (MVP Scope)

## 6.1 Goal System

- Single goal per user

- Locked after selection

- Change requires friction (later feature)

---

## 6.2 Proof System

- Image upload

- Timer-based session

- Timestamp validation

---

## 6.3 Streak Engine

- Daily increment

- Miss detection

- Reset after 2 consecutive misses

---

## 6.4 Graph

- Basic line chart

- Compounding visualization

---

## 6.5 Notifications

- Daily reminder

- Miss warning after 1 missed day

---

# 7. Edge Cases

- User submits at 11:59 PM → valid

- Timezone changes → normalize to user timezone

- Offline submission → queue and sync later

- Duplicate proof → blocked

- Backdated entries → not allowed

---

# 8. Data Model (Simplified)

### User

- id

- goal_type

- goal_created_at

- current_streak

- last_checkin_date

### Checkin

- id

- user_id

- date

- proof_type (image/timer)

- proof_url / duration

- timestamp

### StreakHistory (optional)

- user_id

- streak_length

- ended_at

---

# 9. Tech Considerations

## Frontend

- React (Tauri for desktop later)

- Mobile-first UI

## Backend

- Node / Supabase / Firebase

## Storage

- Images → S3 / R2

## Optional APIs (future)

- GitHub (commits)

- Health APIs (Apple Health / Google Fit)

---

# 10. UX Guidelines

- Minimal UI

- High contrast streak numbers

- Emotional states:

  - Fear (loss)

  - Pride (growth)

**No clutter**\
No multiple dashboards\
No gamification overload

---

# 11. Future Roadmap

## Phase 2

- Social accountability

- Public streak profiles

- Friend visibility

## Phase 3

- Leaderboards (“Hall of Discipline”)

- AI feedback on progress

- Smart proof validation

## Phase 4

- Multi-device sync

- Cloud + BYOK hybrid

---

# 12. Risks & Mitigation

## Risk: Users churn after reset

→ Mitigation:

- Show “best streak”

- Encourage restart immediately

## Risk: Fake proof uploads

→ Mitigation:

- Add friction

- Later: AI validation

## Risk: Too harsh system

→ Mitigation:

- Keep product niche (not for everyone)

---

# 13. MVP Definition (What to Build First)

You only ship:

- Goal selection (1 only)

- Daily proof (image + timer)

- Streak counter

- Reset after 2 misses

- Basic graph

- Local notifications

That’s it.

No social.\
No AI.\
No complexity.

---

# 14. Product Positioning

Not:

- Habit tracker

- Productivity tool

But:\
“A system that forces you to stay consistent”