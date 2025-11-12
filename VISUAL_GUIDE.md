# 🎨 Visual Component Guide

## Dashboard Layout Overview

```
┌─────────────────────────────────────────────────────────────────┐
│  HEADER                                                          │
│  ┌──────┐  reboo8   [💬 Chatbot] [🔔 Notifications] [👤 Profile]│
│  │ ≡ Menu│                                                       │
└─────────────────────────────────────────────────────────────────┘

┌──────────────┬────────────────────────────────────────────────────┐
│  SIDEBAR     │  DASHBOARD CONTENT                                 │
│              │                                                     │
│ 🏠 Dashboard │  ┌────────────────────────────────────────────┐   │
│ 📑 Saved Jobs│  │ Welcome back, Piyush! 👋                    │   │
│ 📄 Past Apps │  │ Ready to make today productive?             │   │
│ ⭐ Ratings   │  └────────────────────────────────────────────┘   │
│ ⚙️  Settings │                                                     │
│ ❓ FAQ       │  ┌──────────────────┬──────────────────────┐       │
│              │  │  Hours Worked    │  Assessment Score    │       │
│              │  │  🕐 42.5 hours   │  📊 Score: 87/100    │       │
│              │  │  [Progress Bar]  │  Grade: A            │       │
│              │  └──────────────────┴──────────────────────┘       │
│              │                                                     │
│              │  ┌──────────────────────────────────────────┐      │
│              │  │  💰 Total Earnings: ₹45,750             │      │
│              │  │  [Click to expand breakdown]             │      │
│              │  └──────────────────────────────────────────┘      │
│              │                                                     │
│              │  ┌──────────────────────────────────────────┐      │
│              │  │  💼 Active Projects (2 active, 1 upcoming)│     │
│              │  │  ┌──────────────────────────────────┐    │      │
│              │  │  │ Customer Support - E-commerce    │    │      │
│              │  │  │ Progress: 65% [████████░░░]     │    │      │
│              │  │  │ [Start Work on CCASS Platform]   │    │      │
│              │  │  └──────────────────────────────────┘    │      │
│              │  └──────────────────────────────────────────┘      │
│              │                                                     │
│              │  ┌──────────────────────────────────────────┐      │
│              │  │  🎓 Training & Certificates             │      │
│              │  │  [Grid View] [List View]                 │      │
│              │  │  ┌────────┬────────┐                     │      │
│              │  │  │ Cert 1 │ Cert 2 │                     │      │
│              │  │  │ [View] │ [View] │                     │      │
│              │  │  └────────┴────────┘                     │      │
│              │  └──────────────────────────────────────────┘      │
│              │                                                     │
│              │         [🔍 Find an Opportunity]                   │
└──────────────┴────────────────────────────────────────────────────┘
```

---

## Component Details

### 1. Header Component
```
┌──────────────────────────────────────────────────────────┐
│ [≡]  reboo8          [💬 chatbot]  [🔔3]  [👤 PT]       │
└──────────────────────────────────────────────────────────┘
     │                      │          │        │
     │                      │          │        └─ Profile Dropdown
     │                      │          └────────── Notifications (3 unread)
     │                      └─────────────────── Chatbot Icon
     └────────────────────────────────────────── Menu Toggle
```

**Dropdowns:**

**Notification Dropdown:**
```
┌──────────────────────────────────┐
│ Notifications              [×]   │
├──────────────────────────────────┤
│ 🟦 New Task Available            │
│    Customer Support - High...    │
│    5 minutes ago            [•]  │
├──────────────────────────────────┤
│ 💚 Payment Received              │
│    INR 5,000 credited...         │
│    2 hours ago              [•]  │
├──────────────────────────────────┤
│ 🟥 Security Alert                │
│    New login detected...         │
│    1 day ago                     │
├──────────────────────────────────┤
│      View All Notifications      │
└──────────────────────────────────┘
```

**Profile Dropdown:**
```
┌──────────────────────────────┐
│ [PT]  Piyush Tiwari          │
│       piyush@reboo8.com      │
│       Customer Support       │
├──────────────────────────────┤
│ 👤 View Profile              │
│ ✏️  Edit Profile             │
├──────────────────────────────┤
│ 🚪 Logout                    │
└──────────────────────────────┘
```

---

### 2. Hours Dialog
```
┌─────────────────────────────────┐
│ Hours Worked               🕐   │
├─────────────────────────────────┤
│                                 │
│        42.5 hours               │
│        This month               │
│                                 │
│ Progress                        │
│ 26.5% of 160h                   │
│ [████████░░░░░░░░░░░░░]        │
│                                 │
│ This Week      Monthly Target   │
│ 12.5h          160h             │
│                                 │
│ * Detailed breakdown coming soon│
└─────────────────────────────────┘
```

---

### 3. Assessment Score Card
```
┌─────────────────────────────────┐
│ Assessment Score           🏆   │
├─────────────────────────────────┤
│                                 │
│   87  / 100   [A]               │
│                                 │
│ Level: L1                       │
│ Category: Customer Support      │
│ Status: ✓ Passed                │
│                                 │
│ ℹ️  Ready for the next level?   │
│ [Take L2 Assessment →]          │
└─────────────────────────────────┘
```

---

### 4. Earnings Card (Collapsed)
```
┌──────────────────────────────────────────┐
│ 💰 Total Earnings              [▼]       │
│    November 2025                         │
│                                          │
│                        ₹45,750           │
└──────────────────────────────────────────┘
```

**Earnings Card (Expanded):**
```
┌──────────────────────────────────────────┐
│ 💰 Total Earnings              [▲]       │
│    November 2025                         │
│                                          │
│                        ₹45,750           │
├──────────────────────────────────────────┤
│ ┌─────────┬─────────┬─────────┐         │
│ │📋 Task  │🕐 Hour  │📁 Project│         │
│ │₹12,500  │₹18,750  │₹14,500  │         │
│ └─────────┴─────────┴─────────┘         │
│                                          │
│ ⏳ Pending Payments: ₹8,250              │
│ 🎁 Bonus & Incentives: ₹2,500            │
│                                          │
│ 📅 Next Payout: 15th of every month      │
│                    [📥 Generate Invoice] │
└──────────────────────────────────────────┘
```

---

### 5. Active Projects Card
```
┌────────────────────────────────────────────────┐
│ 💼 Active Projects                        📋  │
│    2 active • 1 upcoming                       │
├────────────────────────────────────────────────┤
│ ┌──────────────────────────────────────────┐  │
│ │ Customer Support - E-commerce            │  │
│ │ [ACTIVE] [HIGH]                          │  │
│ │ 🏢 TechMart Solutions                    │  │
│ │                                          │  │
│ │ Hours: 26/40h    Rate: ₹450/hr          │  │
│ │ Due: 2025-11-20                          │  │
│ │                                          │  │
│ │ Progress: 65%                            │  │
│ │ [█████████████░░░░░░]                   │  │
│ │                                          │  │
│ │ [▶️ Start Work on CCASS Platform]        │  │
│ └──────────────────────────────────────────┘  │
│                                                │
│ ┌──────────────────────────────────────────┐  │
│ │ Data Entry - Insurance Claims            │  │
│ │ [ACTIVE] [MEDIUM]                        │  │
│ │ ... (similar structure)                  │  │
│ └──────────────────────────────────────────┘  │
│                                                │
│          View All Projects →                   │
└────────────────────────────────────────────────┘
```

---

### 6. Training & Certificates (Grid View)
```
┌─────────────────────────────────────────────────┐
│ 🎓 Training & Certificates     [🔲][☰]         │
│    4 certifications earned                      │
├─────────────────────────────────────────────────┤
│ ┌──────────────────┬──────────────────┐         │
│ │ 🏆 Customer      │ 🏆 Data Entry    │         │
│ │    Service       │    Specialist    │         │
│ │                  │                  │         │
│ │ [Communication]  │ [Typing Speed]   │         │
│ │ [Problem Solving]│ [Accuracy]       │         │
│ │                  │                  │         │
│ │ Issued: Sep 2025 │ Issued: Aug 2025 │         │
│ │ [👁 View] [⬇]    │ [👁 View] [⬇]    │         │
│ └──────────────────┴──────────────────┘         │
│ ┌──────────────────┬──────────────────┐         │
│ │ 🏆 Professional  │ 🏆 Time Mgmt     │         │
│ │    Communication │    & Productivity│         │
│ │ ... (similar)    │ ... (similar)    │         │
│ └──────────────────┴──────────────────┘         │
│                                                  │
│ ℹ️  Want to learn more?                         │
│ Explore additional training...                  │
│                      [Browse Courses]           │
└─────────────────────────────────────────────────┘
```

---

## Color Palette

```
┌──────────────────────────────────────────┐
│ Primary Blue (#1E88E5)                   │
│ ████████████████████████████████████     │
│                                          │
│ Dark Blue (#0D47A1)                      │
│ ████████████████████████████████████     │
│                                          │
│ Light Blue (#42A5F5)                     │
│ ████████████████████████████████████     │
│                                          │
│ White (#FFFFFF)                          │
│ ░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░     │
└──────────────────────────────────────────┘
```

---

## Responsive Behavior

### Mobile (< 640px)
```
┌─────────────────────┐
│ [≡]  reboo8  [💬🔔👤]│
├─────────────────────┤
│ Welcome, Piyush! 👋 │
├─────────────────────┤
│ Hours Worked        │
│ (full width)        │
├─────────────────────┤
│ Assessment Score    │
│ (full width)        │
├─────────────────────┤
│ Earnings            │
│ (full width)        │
├─────────────────────┤
│ Active Projects     │
│ (full width)        │
└─────────────────────┘
```

### Tablet (640px - 1024px)
```
┌───────────────────────────────────┐
│ [≡]  reboo8      [💬 🔔 👤]       │
├───────────────────────────────────┤
│ Welcome, Piyush! 👋               │
├─────────────────┬─────────────────┤
│ Hours Worked    │ Assessment Score│
│ (50% width)     │ (50% width)     │
├─────────────────┴─────────────────┤
│ Earnings (full width)             │
└───────────────────────────────────┘
```

### Desktop (> 1024px)
```
┌───┬────────────────────────────────────────────┐
│ S │ Header (full width)                        │
│ i ├────────────────────────────────────────────┤
│ d │ Welcome (full width)                       │
│ e ├──────────────────┬─────────────────────────┤
│ b │ Hours (50%)      │ Assessment (50%)        │
│ a ├──────────────────┴─────────────────────────┤
│ r │ Earnings (full width)                      │
│   ├────────────────────────────────────────────┤
│   │ Projects (full width)                      │
│   ├────────────────────────────────────────────┤
│   │ Certificates (full width)                  │
└───┴────────────────────────────────────────────┘
```

---

**Note**: This is an ASCII representation. The actual dashboard uses beautiful gradients, shadows, smooth animations, and professional styling as seen in your signup page reference.
