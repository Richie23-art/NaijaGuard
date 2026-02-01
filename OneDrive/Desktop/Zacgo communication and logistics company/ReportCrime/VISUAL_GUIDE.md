# 🎬 Visual Guide - Media Upload Feature

## 📸 User Interface Preview

### Before (Without Media Upload)

```
┌─────────────────────────────────────┐
│ Incident Narrative                  │
│ [✨ Enhance with AI]                 │
│                                     │
│ ┌─────────────────────────────────┐ │
│ │                                 │ │
│ │  Explain what happened...       │ │
│ │  (5 rows textarea)              │ │
│ │                                 │ │
│ └─────────────────────────────────┘ │
│                                     │
│ [Toggle] Anonymous Filing           │
├─────────────────────────────────────┤
│ [FILE OFFICIAL REPORT]              │
└─────────────────────────────────────┘
```

### After (With Media Upload)

```
┌─────────────────────────────────────┐
│ Incident Narrative                  │
│ [✨ Enhance with AI]                 │
│ ┌─────────────────────────────────┐ │
│ │ Explain what happened...        │ │
│ │ (5 rows textarea)               │ │
│ └─────────────────────────────────┘ │
├─────────────────────────────────────┤
│ 📸 Media Evidence (Optional)        │
│ ┌─────────────────────────────────┐ │
│ │        📸                       │ │
│ │  Click to upload or drag        │ │
│ │  images/videos                  │ │
│ │  PNG, JPG, MP4 (Max 50MB)       │ │
│ └─────────────────────────────────┘ │
├─────────────────────────────────────┤
│ Uploaded Files (2)                  │
│ ┌─────────────────────────────────┐ │
│ │ 📷 incident.jpg        1.5 MB  ×│ │
│ └─────────────────────────────────┘ │
│ ┌─────────────────────────────────┐ │
│ │ 🎥 video_evidence.mp4  25 MB   ×│ │
│ └─────────────────────────────────┘ │
├─────────────────────────────────────┤
│ [Toggle] Anonymous Filing           │
├─────────────────────────────────────┤
│ [FILE OFFICIAL REPORT]              │
└─────────────────────────────────────┘
```

---

## 🔄 User Flow Diagram

```
START
  ↓
[Open Report Tab]
  ↓
[Select Crime Type] ← Robbery, Assault, Fraud, Vandal
  ↓
[Enter Location]
  ↓
[Write Description]
  ↓
[OPTIONAL: Enhance with AI] → AI improves text
  ↓
[OPTIONAL: Add Media] ← NEW FEATURE
  ├─ Click Upload Area
  ├─ Select Files (PNG, JPG, MP4)
  ├─ Files Display with Size
  └─ Can Remove Individual Files
  ↓
[OPTIONAL: Anonymous Mode] → Toggle on/off
  ↓
[Click: FILE OFFICIAL REPORT]
  ↓
[Success Message] ← Report + Media sent
  ↓
END (Auto-refresh Feed)
```

---

## 📁 File Upload State Flow

```
┌─────────────────────────────────────────┐
│         FORM STATE MANAGEMENT           │
├─────────────────────────────────────────┤
│                                         │
│  form = {                               │
│    type: "Robbery",                    │
│    location: "Ikeja, Lagos",           │
│    description: "...",                 │
│    anonymous: false,                   │
│    media: [                   ← NEW     │
│      {                                  │
│        id: 1740567890.123,             │
│        name: "photo.jpg",              │
│        size: 2097152,                  │
│        type: "image/jpeg",             │
│        file: <File object>             │
│      },                                │
│      {                                 │
│        id: 1740567891.456,             │
│        name: "video.mp4",              │
│        size: 26214400,                │
│        type: "video/mp4",              │
│        file: <File object>             │
│      }                                 │
│    ]                                   │
│  }                                     │
│                                         │
└─────────────────────────────────────────┘
     ↓ handleSubmit()
     ↓
┌─────────────────────────────────────────┐
│    NEW REPORT CREATED WITH MEDIA        │
├─────────────────────────────────────────┤
│                                         │
│  {                                     │
│    id: 2,                              │
│    type: "Robbery",                   │
│    location: "Ikeja, Lagos",          │
│    description: "...",                │
│    media: [ { ... }, { ... } ],  ← Media attached
│    anonymous: false,                  │
│    status: "Pending",                │
│    timestamp: "Just now",             │
│    priority: "Normal"                 │
│  }                                    │
│                                        │
└─────────────────────────────────────────┘
```

---

## 🎯 Component Hierarchy

```
<App>
  ├─ Header
  ├─ Main Content
  │  └─ [activeTab === "report"]
  │     └─ Form
  │        ├─ Crime Type Selection
  │        ├─ Location Input
  │        ├─ Description TextArea
  │        ├─ Media Upload Section [NEW]
  │        │  ├─ Upload Input (hidden)
  │        │  ├─ Upload Area
  │        │  │  └─ Camera Icon
  │        │  │  └─ Instructions
  │        │  └─ Uploaded Files List [NEW]
  │        │     └─ File Item (repeating)
  │        │        ├─ Camera Icon
  │        │        ├─ File Info
  │        │        └─ Remove Button
  │        ├─ Anonymous Toggle
  │        └─ Submit Button
  └─ Navigation Bar
```

---

## 🔌 API Integration (Files)

```
Report Submission:
┌──────────────────────┐
│  User clicks Submit  │
└──────────────┬───────┘
               ↓
       ┌───────────────────────────┐
       │ Validate:                 │
       │ - Type selected           │
       │ - Location entered        │
       │ - Description (optional)  │
       │ - Files valid (optional)  │
       └───────────┬───────────────┘
                   ↓
        ┌──────────────────────────────┐
        │ Create Report Object with:   │
        │ - All form data              │
        │ - Media array [NEW]          │
        │ - Timestamp                  │
        │ - Status: "Pending"          │
        └──────────────┬───────────────┘
                       ↓
       ┌──────────────────────────────┐
       │ Future: Upload to Backend     │
       │ - Send files to cloud storage │
       │ - Encrypt files              │
       │ - Associate with report      │
       │ - Return file URLs           │
       └──────────────┬───────────────┘
                       ↓
          ┌────────────────────────┐
          │ Show Success Message   │
          │ "Report Logged"        │
          └────────────┬───────────┘
                       ↓
              ┌─────────────────┐
              │ Auto-refresh    │
              │ Feed Tab        │
              └─────────────────┘
```

---

## 📱 Responsive Behavior

```
DESKTOP (> 768px)
┌───────────────────────────────────────────┐
│         Upload Area (full width)          │
│  ┌─────────────────────────────────────┐  │
│  │     📸  Click to upload             │  │
│  │         images/videos               │  │
│  └─────────────────────────────────────┘  │
│                                           │
│ Files in 1 column (full width):          │
│ ┌──────────────────────────────────────┐ │
│ │ 📷 incident.jpg         1.5 MB  ×   │ │
│ └──────────────────────────────────────┘ │
│ ┌──────────────────────────────────────┐ │
│ │ 🎥 video_evidence.mp4   25 MB   ×   │ │
│ └──────────────────────────────────────┘ │
└───────────────────────────────────────────┘

MOBILE (< 768px)
┌──────────────────────┐
│  Upload Area         │
│ ┌──────────────────┐ │
│ │   📸 Click to    │ │
│ │   upload         │ │
│ │   images/videos  │ │
│ └──────────────────┘ │
│                      │
│ Files Stacked:       │
│ ┌──────────────────┐ │
│ │📷incident.jpg   │ │
│ │1.5 MB        ×  │ │
│ └──────────────────┘ │
│ ┌──────────────────┐ │
│ │🎥video.mp4      │ │
│ │25 MB         ×  │ │
│ └──────────────────┘ │
└──────────────────────┘
```

---

## ⚙️ Technical Architecture

```
┌─────────────────────────────────────────────────┐
│           React Component (App)                 │
├─────────────────────────────────────────────────┤
│                                                 │
│  State Management:                             │
│  ├─ form (includes media array)                │
│  ├─ fileInputRef (useRef)                      │
│  └─ Other existing state...                    │
│                                                 │
│  Event Handlers:                               │
│  ├─ handleMediaUpload()  ← NEW                 │
│  ├─ removeMedia()        ← NEW                 │
│  ├─ handleSubmit()       ← UPDATED             │
│  └─ Other handlers...                          │
│                                                 │
│  UI Components:                                │
│  ├─ Media Upload Zone    ← NEW                 │
│  │  └─ Hidden File Input                       │
│  ├─ File List            ← NEW                 │
│  │  └─ File Items (mapped)                     │
│  └─ Other components...                        │
│                                                 │
└─────────────────────────────────────────────────┘
           ↓ Renders to
┌─────────────────────────────────────────────────┐
│            DOM / HTML Elements                  │
├─────────────────────────────────────────────────┤
│                                                 │
│  <input type="file" ref={fileInputRef} ... /> │
│  <div onClick={() => fileInputRef?.click()} /> │
│  <div>{form.media.map(file => ...)}</div>     │
│                                                 │
└─────────────────────────────────────────────────┘
```

---

## 🎨 Color & Style System

```
UPLOAD AREA
┌────────────────────────────────────┐
│ Border: border-emerald-300 (dashed)│
│ Hover BG: hover:bg-emerald-50      │
│ Icon Color: text-emerald-500       │
│ Padding: p-6                       │
│ Rounded: rounded-2xl               │
└────────────────────────────────────┘

UPLOADED FILE ITEM
┌────────────────────────────────────┐
│ BG: bg-emerald-50                  │
│ Border: border-emerald-200         │
│ Icon: text-emerald-600             │
│ Text: text-slate-700               │
│ Size: text-slate-500               │
│ Remove: text-red-500 hover red-700 │
│ Rounded: rounded-xl                │
│ Padding: p-3                       │
└────────────────────────────────────┘
```

---

## 📊 File Size Display

```javascript
// Conversion Formula:
fileSize (bytes) → MB

Example:
- 1,048,576 bytes → 1.00 MB
- 2,097,152 bytes → 2.00 MB
- 26,214,400 bytes → 25.00 MB

Display Code:
{(file.size / 1024 / 1024).toFixed(2)} MB
```

---

## ✨ Animation & Interactions

```
UPLOAD AREA
- Hover: Border color changes, background fades in
- Cursor: pointer
- Icon: scale-110 on hover
- Transition: smooth color & scale changes

FILE LIST
- List appears: Smooth fade-in animation
- File count: Dynamic (reflects current uploads)
- Remove button: Color changes red on hover
- Delete action: Instant removal

FORM RESET
- After submission:
  - Modal shows success
  - After 2 seconds: auto-redirect to Feed
  - Media array cleared: []
```

---

## 🔐 Data Validation

```
FILE VALIDATION:
├─ File Type
│  ├─ Accept: image/* (PNG, JPG, etc.)
│  └─ Accept: video/* (MP4, etc.)
│
├─ File Size
│  └─ Max: 50 MB (configurable)
│
└─ Metadata Captured
   ├─ File name (original)
   ├─ File size (bytes)
   ├─ File type (MIME)
   └─ File object (for upload)

FORM VALIDATION:
├─ Type: Required (cannot submit without)
├─ Location: Required (cannot submit without)
├─ Description: Optional
└─ Media: Optional
```

---

## 🚀 Deployment Checklist

```
Before Pushing to GitHub:
✅ Media upload UI visible
✅ File selection working
✅ File list displays correctly
✅ Remove button removes files
✅ Form resets after submission
✅ Responsive on mobile
✅ No console errors
✅ All dependencies installed

Before Deploying to Vercel:
✅ Code pushed to GitHub
✅ Environment variables set
✅ Build passes locally (npm run build)
✅ Preview works (npm run preview)
✅ API keys configured
✅ Custom domain setup (optional)

After Deployment:
✅ Live URL accessible
✅ All features working
✅ No 404 errors
✅ Media upload functional
✅ Forms submit correctly
✅ Mobile responsiveness OK
```

---

**This visual guide helps you understand the complete media upload implementation!**
