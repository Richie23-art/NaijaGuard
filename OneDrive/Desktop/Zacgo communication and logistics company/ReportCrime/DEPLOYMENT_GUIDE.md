# NaijaGuard - Crime Reporting Platform

A modern, responsive crime reporting application built with React, Vite, and Tailwind CSS, featuring AI-powered report enhancement and citizen safety features.

## 🎯 Features

- **📱 Incident Reporting**: Submit crime reports with detailed descriptions
- **📸 Media Evidence**: Upload images and videos of incidents for evidence
- **🤖 AI Enhancement**: Automatically improve report clarity with Gemini AI
- **💬 AI Safety Assistant**: Chat with AI for safety advice and legal information
- **🆘 SOS Panic Mode**: Emergency alert system with location tracking
- **👁️ Anonymous Filing**: Report crimes while maintaining anonymity
- **📊 Public Activity Feed**: View reported incidents and tracking status

## 🚀 New Media Upload Feature

### What's New

Users can now upload **images and videos** as evidence when filing incident reports:

- Support for PNG, JPG, and MP4 formats
- Multiple file uploads per report
- File size validation (max 50MB)
- Visual file management with removal option
- Secure encrypted transmission to authorities

### How to Use

1. Navigate to the **Report** tab
2. Fill in incident type, location, and narrative
3. Click the **📸 Media Evidence** section
4. Upload images or videos of the incident
5. Review uploaded files and remove if needed
6. Submit your complete report

## 🛠️ Tech Stack

- **Frontend**: React 18.2 + Vite 5.0
- **Styling**: Tailwind CSS 3.3 + PostCSS
- **UI Icons**: Lucide React
- **AI Integration**: Google Gemini API
- **Build Tool**: Vite

## 📋 Installation

```bash
# Install dependencies
npm install

# Start development server
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview
```

## 🔑 Environment Setup

Create a `.env.local` file with your Gemini API key:

```
VITE_GEMINI_API_KEY=your_api_key_here
```

## 📱 Application Structure

- **Report Tab**: File new incident reports with evidence
- **Feed Tab**: View all public incident reports
- **Safety Tab**: AI-powered safety assistant chatbot
- **SOS Tab**: Emergency panic alarm system
- **Profile Tab**: User account and preferences

## 🔒 Security Features

- Encrypted report transmission
- Anonymous filing options
- Secure media handling
- Location-based authentication
- Audit logging for all actions

## 🌐 Deployment

### GitHub Deployment Steps

1. Initialize repository:

```bash
git init
git add .
git commit -m "Initial commit: NaijaGuard with media upload feature"
git branch -M main
git remote add origin https://github.com/yourusername/naijaguard.git
git push -u origin main
```

2. Push to GitHub:

```bash
git push origin main
```

### Vercel Deployment Steps

1. **Connect Repository**:
   - Go to [vercel.com](https://vercel.com)
   - Click "New Project"
   - Import your GitHub repository
   - Select the ReportCrime folder as root

2. **Configure Environment Variables**:
   - Add `VITE_GEMINI_API_KEY` in Vercel dashboard
   - Settings → Environment Variables

3. **Deploy**:
   - Vercel automatically deploys on git push
   - Production URL: `https://naijaguard.vercel.app`

4. **Update After Changes**:

```bash
git add .
git commit -m "Update: [Your changes]"
git push origin main
# Vercel automatically deploys!
```

## 📝 Incident Report Schema

```json
{
  "id": number,
  "type": "Robbery | Assault | Fraud | Vandal",
  "location": "string",
  "description": "string",
  "media": [
    {
      "id": number,
      "name": "string",
      "size": number,
      "type": "string",
      "file": File
    }
  ],
  "anonymous": boolean,
  "status": "Pending | Investigating | Resolved",
  "priority": "Low | Normal | High",
  "timestamp": "string"
}
```

## 🤝 Contributing

1. Create a feature branch: `git checkout -b feature/your-feature`
2. Commit changes: `git commit -m "feat: description"`
3. Push to branch: `git push origin feature/your-feature`
4. Open a Pull Request

## 📞 Support

For issues or questions, contact: support@naijaguard.com

## 📄 License

MIT License - See LICENSE file for details

---

**Last Updated**: February 2026
**Version**: 0.0.2 (Media Upload Feature Added)
