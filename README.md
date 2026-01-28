# 🧙 RPG Character Sheet (React)

A simple, interactive RPG character sheet built with React. This app allows you to manage a character's basic stats, attributes, gear, spells, and more — all in a sleek web UI.

---

## ⚙️ Features

- Editable fields for:
  - Name, Race, Class, Level
  - Health and Armor Value
  - Core Attributes: Strength, Intelligence, Charisma, Dexterity, Constitution, Wisdom
- Gear list: add/remove gear items
- Spell list: add/remove spells
- Built with React functional components and hooks

---

## 🛠 Installation

1. **Clone the repository**

   ```bash
   git clone https://github.com/your-username/rpg-character-sheet.git
   cd rpg-character-sheet
   ```

2. **Install dependencies**

   ```bash
   npm install
   ```

3. **Run the development server**

   ```bash
   npm run dev
   ```

   Or if using `create-react-app`:

   ```bash
   npm start
   ```

---

## 📁 Project Structure

```
src/
├── components/
│   └── CharacterSheet.jsx      # Main interactive sheet component
├── App.jsx                     # Entry point rendering CharacterSheet
├── main.jsx / index.jsx        # React root render logic
├── index.css                   # Optional styling
```

---

## 📦 Dependencies

- React
- Vite or Create React App (pick one)
- Basic CSS for styling (customizable)

---

## 🚀 Roadmap & Ideas

Here are some ways you could expand the project:

- Add saving/loading to `localStorage`
- Export character to PDF or JSON
- Include image/avatar uploads
- Introduce skill proficiencies or ability modifiers
- Add collapsible sections or tabs (for mobile-friendliness)
- Integrate with a dice roller (for rolling attributes or attacks)

```
