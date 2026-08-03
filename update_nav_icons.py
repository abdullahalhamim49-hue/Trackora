import re

with open('src/components/Navigation.tsx', 'r') as f:
    content = f.read()

# Replace imports
old_imports = "import { Home, Calendar, BarChart2, Settings } from 'lucide-react';"
new_imports = "import { Hourglass, Calendar, Users, LayoutDashboard } from 'lucide-react';"
content = content.replace(old_imports, new_imports)

# Replace nav items
old_nav = """  const navItems = [
    { id: 'home', label: 'Home', icon: Home },
    { id: 'planner', label: 'Planner', icon: Calendar },
    { id: 'insights', label: 'Insights', icon: BarChart2 },
    { id: 'settings', label: 'Settings', icon: Settings },
  ] as const;"""

new_nav = """  const navItems = [
    { id: 'focus', label: 'Focus', icon: Hourglass },
    { id: 'planner', label: 'Planner', icon: Calendar },
    { id: 'groups', label: 'Groups', icon: Users },
    { id: 'blocks', label: 'Blocks', icon: LayoutDashboard },
  ] as const;"""
content = content.replace(old_nav, new_nav)

# Replace activeTab defaults if any (wait, activeTab is from AppContext)
with open('src/components/Navigation.tsx', 'w') as f:
    f.write(content)

with open('src/types.ts', 'r') as f:
    types = f.read()
types = types.replace("'home' | 'planner' | 'insights' | 'settings'", "'focus' | 'planner' | 'groups' | 'blocks'")
with open('src/types.ts', 'w') as f:
    f.write(types)

with open('src/App.tsx', 'r') as f:
    app = f.read()
app = app.replace("activeTab === 'home'", "activeTab === 'focus'")
app = app.replace("activeTab === 'insights'", "activeTab === 'groups'")
app = app.replace("activeTab === 'settings'", "activeTab === 'blocks'")
# Update initial tab
app = app.replace("useState<'home' | 'planner' | 'insights' | 'settings'>('home')", "useState<'focus' | 'planner' | 'groups' | 'blocks'>('planner')")
with open('src/App.tsx', 'w') as f:
    f.write(app)

print("Updated nav items.")
