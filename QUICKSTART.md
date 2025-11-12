# 🚀 Quick Start Guide - Reboo8 Agent Dashboard

## ⚡ Get Running in 3 Minutes

### Step 1: Install Dependencies (1 min)
```bash
cd reboo8-dashboard
npm install
```

### Step 2: Set Up Environment (30 sec)
```bash
# Copy the example environment file
cp .env.example .env

# Edit .env if needed (optional for local development)
```

### Step 3: Start Development Server (30 sec)
```bash
npm run dev
```

🎉 **Done!** Open http://localhost:3000 in your browser

---

## 📋 What You'll See

### ✅ Fully Functional UI
- **Header**: Menu toggle, chatbot icon, notifications, profile dropdown
- **Sidebar**: Navigation menu with Dashboard, Saved Jobs, etc.
- **Dashboard**: 
  - Hours worked widget
  - Assessment score card
  - Expandable earnings breakdown
  - Active projects with CCASS links
  - Training certificates (grid/list view)
  - Find Opportunity button

### 📊 Demo Data
All components show realistic demo data to help you visualize the final product.

---

## 🔌 Next: Connect to Backend

### Quick Integration Example

**Before** (Mock Data):
```javascript
const hoursData = {
  totalHours: 42.5,
  thisWeek: 12.5
};
```

**After** (Real API):
```javascript
import { agentAPI } from '../utils/api';

const [hoursData, setHoursData] = useState(null);

useEffect(() => {
  const fetchData = async () => {
    const data = await agentAPI.getHours();
    setHoursData(data);
  };
  fetchData();
}, []);
```

See `src/utils/apiIntegrationExamples.js` for complete examples!

---

## 🎨 Key Features

### Colors (Brand Consistent)
- Primary Blue: `#1E88E5`
- Dark Blue: `#0D47A1`
- White backgrounds
- (Matches your signup page)

### Responsive Design
- ✅ Mobile (< 640px)
- ✅ Tablet (640px - 1024px)
- ✅ Desktop (> 1024px)

### Interactive Elements
- Expandable earnings card
- Toggle certificate views (grid/list)
- Dropdown menus
- Hover effects
- Smooth animations

---

## 📁 Important Files

| File | Purpose |
|------|---------|
| `README.md` | Complete documentation |
| `DEPLOYMENT.md` | Production deployment guide |
| `PROJECT_STRUCTURE.md` | File structure overview |
| `src/utils/api.js` | API integration setup |
| `src/utils/apiIntegrationExamples.js` | Code examples |

---

## 🐛 Troubleshooting

### Port Already in Use?
```bash
# Kill process on port 3000
lsof -ti:3000 | xargs kill -9

# Or use a different port
npm run dev -- --port 3001
```

### Dependencies Won't Install?
```bash
# Clear npm cache
npm cache clean --force
rm -rf node_modules package-lock.json
npm install
```

### Build Issues?
```bash
# Clear Vite cache
rm -rf node_modules/.vite
npm run dev
```

---

## 💡 Pro Tips

### 1. Hot Module Replacement
Save any file and see instant updates in the browser - no refresh needed!

### 2. Inspect Components
Open React DevTools in your browser to inspect component state and props.

### 3. Test Responsiveness
- Press `F12` → Toggle device toolbar
- Test on: iPhone SE, iPad, Desktop

### 4. Check Console
Keep browser console open to see any errors or API call logs.

---

## 🎯 Development Workflow

1. **Start Server**: `npm run dev`
2. **Make Changes**: Edit files in `src/`
3. **See Updates**: Browser updates automatically
4. **Check Console**: Look for errors
5. **Test Mobile**: Use device toolbar
6. **Commit**: Git commit when ready

---

## 📞 Need Help?

### Questions about:
- **Code Structure**: Check `PROJECT_STRUCTURE.md`
- **API Integration**: See `src/utils/apiIntegrationExamples.js`
- **Deployment**: Read `DEPLOYMENT.md`
- **Setup Issues**: Contact team lead

---

## ✅ Checklist Before Committing

- [ ] Code runs without errors
- [ ] Tested on mobile view
- [ ] Checked browser console
- [ ] Added appropriate comments
- [ ] Followed existing code style
- [ ] Updated README if needed

---

## 🎓 Learn the Stack

New to React or Tailwind? Here are quick resources:

**React Hooks (5 min read)**
https://react.dev/learn

**Tailwind Utility Classes (5 min read)**
https://tailwindcss.com/docs/utility-first

**Vite Setup (3 min read)**
https://vitejs.dev/guide/

---

## 🚢 Ready to Deploy?

Once development is complete:

```bash
# Build for production
npm run build

# Preview production build
npm run preview
```

Then follow `DEPLOYMENT.md` for deployment instructions.

---

**Happy Coding! Let's build something amazing for Reboo8 agents! 🎉**
