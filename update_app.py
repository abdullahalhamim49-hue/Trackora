import os

with open('src/App.tsx', 'r') as f:
    content = f.read()

# Remove Header import and rendering
content = content.replace("import { Header } from './components/Header';\n", "")
content = content.replace("{activeTab === 'focus' && <Header />}\n", "")

with open('src/App.tsx', 'w') as f:
    f.write(content)
