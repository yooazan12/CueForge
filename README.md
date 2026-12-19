[README.md](https://github.com/user-attachments/files/36589554/README.md)
# CueForge

Offline sound cue editor for short videos. Open CueForge.html directly in desktop Chrome. No installation, accounts, network calls or API keys. Press Space to play the included demo.

1. Load an H.264 MP4 up to five minutes long. Choose Detect cuts to place impact sounds at likely edits. The scanner compares downsampled RGB frames every 100 ms. Rapid motion or flashes can trigger false positives and subtle cuts can be missed. It cannot identify actions.
2. Select cues to change their start times, effects and levels. Press M to mark a moment during playback. Use + Sound to add a local audio sample at the playhead (up to 30 seconds and 20 MB). Start a whoosh about 0.23 seconds before the target so the peak lines up.
3. Export WAV and place it at time zero alongside your original clip. The stereo 48 kHz 16-bit file contains effects only. Tails stop at the end of the video. If the mix exceeds full scale the entire export is attenuated to avoid clipping. Preview levels may differ.
4. Export CSV for a record of cue times and levels. Sessions are in memory only. CSV cannot restore a project.

## Development

Edit the HTML directly. All logic is in the script after the embedded demo. Run `node test.cjs` in this directory with Node 22+ and FFmpeg on PATH. The test uses decoded demo frames and mocked browser controls to verify cut locations, editing and WAV output. For manual QA check playback, seeking, custom sample import and export with a known clip.

Apache-2.0. Imported media remains yours.
