import re
import os

file_path = r'c:\Users\myboo\Desktop\AppDev\trackifyy\Trackify2\node_modules\react-native-track-player\android\src\main\java\com\doublesymmetry\trackplayer\module\MusicModule.kt'

if not os.path.exists(file_path):
    print(f"File not found: {file_path}")
    exit(1)

with open(file_path, 'r', encoding='utf-8') as f:
    text = f.read()

# Regex to find the assignment to scope.launch with opening brace
# We capture the whitespace before equal sign to preserve formatting
regex = re.compile(r'(\s*)=\s*scope\.launch\s*\{')

new_text_parts = []
curr_idx = 0

while True:
    match = regex.search(text, curr_idx)
    if not match:
        new_text_parts.append(text[curr_idx:])
        break
    
    # Append content before the match
    start_match, end_match = match.span()
    new_text_parts.append(text[curr_idx:start_match])
    
    # We replace assignment with block opening.
    # match.group(1) is the whitespace before '='.
    # We append that whitespace, then "{ scope.launch {"
    new_text_parts.append(match.group(1) + "{ scope.launch {")
    
    # Advance parser to inside the brace (end_match is index right after '{')
    curr_idx = end_match
    
    # Brace counting
    brace_count = 1
    chunk_start = curr_idx
    
    while curr_idx < len(text) and brace_count > 0:
        char = text[curr_idx]
        if char == '{':
            brace_count += 1
        elif char == '}':
            brace_count -= 1
        curr_idx += 1
        
    # Append the body of the scope.launch block
    # text[chunk_start:curr_idx] includes the closing '}' of scope.launch
    new_text_parts.append(text[chunk_start:curr_idx])
    
    # Add the closing brace for the function
    new_text_parts.append("}")
    
    # Continue searching from current position
    # Loop continues

output = "".join(new_text_parts)

with open(file_path, 'w', encoding='utf-8') as f:
    f.write(output)

print("Successfully patched methods in MusicModule.kt")
