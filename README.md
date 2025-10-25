# 🌟 React Reusable UI Components Library

A small, customizable React component library built with **Material UI**, focused on reusability, flexibility, and clean design.

This project includes a set of **core UI components** (Button, Input, Card, Modal, and Alert/Toast) with a playground interface that allows live customization and preview.

---

## 🚀 Features

- 🔁 **Reusable Components** — designed to work across multiple pages and projects
- 🎨 **Customizable via Props** — control styles, layout, and behavior easily
- 💡 **Interactive Playground** — preview and edit props live
- 🧩 **Scalable Architecture** — add or modify components with minimal effort
- 📘 **Code Preview** — see and copy the JSX implementation instantly

---

## 🧱 Components Overview

### 1. **CustomButton**

A flexible button supporting:

- Variants: `contained`, `outlined`, `text`
- Colors: `primary`, `secondary`, `error`, etc.
- Sizes: `small`, `medium`, `large`
- Icons (start or end)
- Disabled state

**Props Example:**

```jsx
<CustomButton
  variant="contained"
  color="primary"
  size="medium"
  onClick={() => alert("Clicked!")}
>
  Click Me
</CustomButton>

2. CustomInput

An input field with multiple states and validation support.

Props:

label

error

success

disabled

required

Example:

<CustomInput
  label="Email"
  required
  error="Invalid email format"
/>

3. CustomCard

A content container used for products, profiles, or articles.
Supports both column and row layouts.

Props:

layout: "column" | "row"

image: string (URL)

title: string

description: string

Example:

<CustomCard
  layout="row"
  image="https://source.unsplash.com/400x300/?spa"
  title="Luxury Spa Resort"
  description="Experience the finest relaxation and rejuvenation."
/>

4. CustomModal

A toggleable modal component that renders children inside it.

Props:

open: boolean

onClose: function

title: string

children: ReactNode

Example:

<CustomModal open={isOpen} onClose={() => setIsOpen(false)} title="Welcome!">
  <Typography>This is a reusable modal component.</Typography>
</CustomModal>

5. CustomAlert / Toast

Used for success, error, or info messages.
Can be easily adapted for both inline alerts and toast notifications.

Props:

type: "success" | "error" | "info"

message: string

onClose: function (optional)

Example:

<CustomAlert type="success" message="Form submitted successfully!" />

🧰 Project Structure
src/
│
├── components/
│   ├── CustomButton.jsx
│   ├── CustomInput.jsx
│   ├── CustomCard.jsx
│   ├── CustomModal.jsx
│   └── CustomAlert.jsx
│
├── playground/
│   ├── ButtonPlayground.jsx
│   ├── InputPlayground.jsx
│   ├── CardPlayground.jsx
│   ├── ModalPlayground.jsx
│   └── AlertPlayground.jsx
│
└── App.jsx

🪄 How to Run

Clone the repository

git clone https://github.com/yourusername/react-ui-library.git


Navigate to the project folder

cd react-ui-library


Install dependencies

npm install


Run the development server

npm run dev

This allows you to preview and test each component independently.

✨ Future Improvements

Add dark/light theme support

Add unit tests with Jest

Add more component variations (Tabs, Dropdowns, Tooltips)

Publish as an npm package

🩷 Author

Mariam Hussein
Frontend Developer — passionate about clean UI and reusable design.
```
