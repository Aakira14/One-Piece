#!/usr/bin/env python3
from rembg import remove
from PIL import Image
import os

# List of character images
images = [
    'monkeyDluffy.jpg',
    'zoro.jpg',
    'nami.jpg',
    'usopp.jpg',
    'sanji.jpg',
    'tonytonychopper.jpg',
    'nicorobin.png',
    'franky.jpg',
    'brook.jpg',
    'jinbe.jpg'
]

# Get the current directory
current_dir = os.path.dirname(os.path.abspath(__file__))

print("🎨 Starting background removal process...\n")

for img_name in images:
    img_path = os.path.join(current_dir, img_name)
    
    if not os.path.exists(img_path):
        print(f"⚠️  {img_name} - File not found, skipping...")
        continue
    
    try:
        # Read the image
        print(f"Processing: {img_name}...", end=" ")
        input_img = Image.open(img_path)
        
        # Remove background
        output_img = remove(input_img)
        
        # Convert to PNG if it's a JPG (to preserve transparency)
        output_name = os.path.splitext(img_name)[0] + '_no_bg.png'
        output_path = os.path.join(current_dir, output_name)
        
        # Save the image
        output_img.save(output_path)
        print(f"✅ Saved as {output_name}")
        
    except Exception as e:
        print(f"❌ Error: {str(e)}")

print("\n✨ Background removal complete!")
print("All processed images saved with '_no_bg' suffix")
