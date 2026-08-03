import os
import re

def replace_theme(filepath):
    with open(filepath, 'r') as f:
        content = f.read()

    # Colors
    # Backgrounds
    content = content.replace('bg-[#0f0f11]', 'bg-[#0F1115]')
    content = content.replace('bg-[#09090b]', 'bg-[#0F1115]')
    content = content.replace('bg-[#141416]', 'bg-[#171A1F]')
    content = content.replace('bg-[#1A1A1A]', 'bg-[#1C1F26]')
    content = content.replace('bg-[#27272A]', 'bg-[#2A2F38]')
    content = content.replace('bg-[#3F3F46]', 'bg-[#2A2F38]')
    content = content.replace('bg-[#22C55E]', 'bg-[#4CAF50]')
    content = content.replace('bg-[#16a34a]', 'bg-[#388E3C]')
    content = content.replace('bg-zinc-900', 'bg-[#1C1F26]')
    content = content.replace('bg-zinc-800', 'bg-[#2A2F38]')
    content = content.replace('bg-zinc-950', 'bg-[#0F1115]')

    # Text
    content = content.replace('text-[#A1A1AA]', 'text-[#A0A7B4]')
    content = content.replace('text-[#D4D4D8]', 'text-[#F2F2F2]')
    content = content.replace('text-white', 'text-[#F2F2F2]')
    content = content.replace('text-[#22C55E]', 'text-[#4CAF50]')
    content = content.replace('text-zinc-500', 'text-[#6B7280]')
    content = content.replace('text-zinc-400', 'text-[#A0A7B4]')
    content = content.replace('text-zinc-300', 'text-[#F2F2F2]')
    content = content.replace('text-zinc-200', 'text-[#F2F2F2]')
    content = content.replace('text-zinc-100', 'text-[#F2F2F2]')

    # Borders
    content = content.replace('border-[#27272A]', 'border-[#2A2F38]')
    content = content.replace('border-[#3F3F46]', 'border-[#2A2F38]')
    content = content.replace('border-[#22C55E]', 'border-[#4CAF50]')
    content = content.replace('border-zinc-800', 'border-[#2A2F38]')
    content = content.replace('border-zinc-700', 'border-[#2A2F38]')

    # Shadows
    content = content.replace('shadow-2xl', 'shadow-sm')
    content = content.replace('shadow-lg', 'shadow-sm')
    content = content.replace('shadow-md', 'shadow-sm')

    # Border Radius
    content = content.replace('rounded-[24px]', 'rounded-[20px]')
    content = content.replace('rounded-[2rem]', 'rounded-[20px]')
    content = content.replace('rounded-[2.5rem]', 'rounded-[20px]')
    content = content.replace('rounded-3xl', 'rounded-[20px]')
    content = content.replace('rounded-2xl', 'rounded-[16px]')

    # Specific colors
    content = content.replace('text-amber-400', 'text-[#D9A441]')
    content = content.replace('text-amber-300', 'text-[#D9A441]')
    content = content.replace('bg-amber-400', 'bg-[#D9A441]')
    content = content.replace('bg-amber-500', 'bg-[#D9A441]')
    content = content.replace('text-orange-400', 'text-[#D9A441]')
    content = content.replace('bg-orange-500', 'bg-[#D9A441]')

    content = content.replace('text-indigo-400', 'text-[#5B8DEF]')
    content = content.replace('bg-indigo-500', 'bg-[#5B8DEF]')
    
    content = content.replace('text-purple-400', 'text-[#8B7CF8]')
    content = content.replace('bg-purple-500', 'bg-[#8B7CF8]')

    with open(filepath, 'w') as f:
        f.write(content)

for root, _, files in os.walk('src'):
    for file in files:
        if file.endswith('.tsx') or file.endswith('.css'):
            replace_theme(os.path.join(root, file))

print("Theme updated.")
