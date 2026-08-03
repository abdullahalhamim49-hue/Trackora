import os
import re

def replace_theme(filepath):
    with open(filepath, 'r') as f:
        content = f.read()

    # Revert Backgrounds
    content = content.replace('bg-[#0F1115]', 'bg-[#0f0f11]')
    content = content.replace('bg-[#171A1F]', 'bg-[#141416]')
    content = content.replace('bg-[#1C1F26]', 'bg-[#1A1A1A]')
    content = content.replace('bg-[#2A2F38]', 'bg-[#27272A]')
    content = content.replace('bg-[#4CAF50]', 'bg-[#22C55E]')
    content = content.replace('bg-[#388E3C]', 'bg-[#16a34a]')

    # Revert Text
    content = content.replace('text-[#A0A7B4]', 'text-[#A1A1AA]')
    content = content.replace('text-[#F2F2F2]', 'text-white')
    content = content.replace('text-[#4CAF50]', 'text-[#22C55E]')
    content = content.replace('text-[#6B7280]', 'text-[#A1A1AA]/60')

    # Revert Borders
    content = content.replace('border-[#2A2F38]', 'border-[#27272A]')
    content = content.replace('border-[#3F4654]', 'border-[#3F3F46]')
    content = content.replace('border-[#4CAF50]', 'border-[#22C55E]')

    # Border Radius (Reverting some to larger radiuses for premium feel in reference)
    content = content.replace('rounded-[20px]', 'rounded-[24px]')
    content = content.replace('rounded-[16px]', 'rounded-[20px]')

    # Revert Specific colors
    content = content.replace('text-[#D9A441]', 'text-amber-400')
    content = content.replace('bg-[#D9A441]', 'bg-amber-400')
    
    content = content.replace('text-[#5B8DEF]', 'text-indigo-400')
    content = content.replace('bg-[#5B8DEF]', 'bg-indigo-500')
    
    content = content.replace('text-[#8B7CF8]', 'text-purple-400')
    content = content.replace('bg-[#8B7CF8]', 'bg-purple-500')

    with open(filepath, 'w') as f:
        f.write(content)

for root, _, files in os.walk('src'):
    for file in files:
        if file.endswith('.tsx'):
            replace_theme(os.path.join(root, file))

print("Theme updated.")
