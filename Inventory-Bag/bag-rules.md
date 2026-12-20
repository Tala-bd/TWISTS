# Source of Truth: Inventory Bag

> **AI Instruction:** This file is the source of truth for the project. Stick to the story rules, design, and logic requirements listed here. Write clean, readable client-side HTML, CSS, and JavaScript only. Respond and write all code, comments, and UI text in English.

## 1. Story World & Vibe
- **Bag / Project Name:** Naruto's Inventory Bag
- **User & Situation:** Naruto is a ninja who has an A rank mission, he needs to choose what items he wants to take with him carefully.
- **UI Tone & Language:** anime themed and colorful, japanese ninja inspired. 

## 2. Design & Layout (CSS)
- **Language Direction:** English, left-to-right (`dir="ltr"`).
- **Color Palette & Vibe:** color pallete consists of orange, dark blue, beige, brown, and blackish grey. witha theme of scrolls that are red brown white and green, and beige.
- **Screen Layout:**
  - Top section: Bag title and a short intro sentence.
  - Available items area: Items on screen that can be collected.
  - Bag area: Separate area showing items collected inside the bag.
  - Feedback area: Status bar showing how many items are in the bag and a short confirmation message when updated.

## 3. Logic & Behavior (JavaScript)
- **Starter items on screen (2 examples):**
  1. [Item 1 Name] - 5 Kunai
  2. [Item 2 Name] - 3 Shuriken
  3. [Item 3 Name] - Frog Wallet (Can be used to store money)
  4. [Item 4 Name] - Food Pills
  5. [Item 5 Name] - Storage Scroll (Can be used to 2 items)
  6. [Item 6 Name] - Medical Kit
  7. [Item 7 Name] - Comic Book
  8. [Item 8 Name] - Instant Ramen
  9. [Item 9 Name] - Paper Bombs
- **How to fill the bag:**
  - Clicking an item in the available items area moves it to the bag area and updates the item counter.
  - [Optional: clicking an item inside the bag returns it to the available items area]
- **Extra simple rule (optional):**
  - limit the bag to a maximum of 5 items in total. the storage scroll adds 2 slots to the bag.

## 4. AI Working Rules
- Work with me step by step; only do the step I ask for each time.
- Add short English comments above main JavaScript functions so I can understand the code.