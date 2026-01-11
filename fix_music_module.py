
import os

file_path = r'c:\Users\myboo\Desktop\AppDev\trackifyy\Trackify2\node_modules\react-native-track-player\android\src\main\java\com\doublesymmetry\trackplayer\module\MusicModule.kt'

with open(file_path, 'r', encoding='utf-8') as f:
    content = f.read()

# Fix 1: Track constructor
content = content.replace('return Track(context, bundle, musicService.ratingType)', 'return Track(context, bundle ?: Bundle(), musicService.ratingType)')

# Fix 2: First Arguments.fromBundle call
content = content.replace('Arguments.fromBundle(musicService.tracks[index].originalItem)', 'Arguments.fromBundle(musicService.tracks[index].originalItem ?: Bundle())')

# Fix 3: Second Arguments.fromBundle call (handling newlines if any, but pure string replace might work if format matches)
# The snippet was:
#             else Arguments.fromBundle(
#                 musicService.tracks[musicService.getCurrentTrackIndex()].originalItem
#             )
# We can replace the inner part
content = content.replace('musicService.tracks[musicService.getCurrentTrackIndex()].originalItem', '(musicService.tracks[musicService.getCurrentTrackIndex()].originalItem ?: Bundle())')

with open(file_path, 'w', encoding='utf-8') as f:
    f.write(content)

print("Patched MusicModule.kt")
