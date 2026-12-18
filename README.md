# Occasion Wish Studio 🎉

An interactive React application for creating, customizing, and sharing greeting cards for **Birthdays, Holidays, Diwali, Holi, and Anniversaries**, packaged with a multi-stage **Docker + Nginx** setup.

## Features
- **Dynamic Occasion Themes**: Switch between Birthday, Holiday, Diwali, Holi, and Anniversary with custom gradients and motifs.
- **Live Customization**: Update recipient name, sender name, date/year, and personal message (with quick preset messages).
- **Interactive Sharing**: Trigger celebratory animations, copy the formatted wish to clipboard, or print/save the card.
- **Production Container**: Multi-stage `Dockerfile` using Node.js for building and Nginx for serving the static bundle.

## Project Structure
```text
occasion-wish-app/
├── src/
│   ├── OccasionWishApp.jsx
│   ├── App.jsx
│   └── main.jsx
├── nginx.conf
├── Dockerfile
├── package.json
└── README.md
