# 🎨 Artwork Table Explorer (React + PrimeReact)

This project is a React + TypeScript application built using **Vite**.  
It displays artwork data from the **Art Institute of Chicago API** inside a PrimeReact DataTable with:

- Server-side pagination  
- Persistent row selection across pages  
- Fixed pagination footer  
- Scrollable table body only  

---

## 🚀 Features

✅ Fetch artworks from the Art Institute of Chicago API  
✅ Display required fields in a structured DataTable  
✅ Server-side pagination (data is loaded page-by-page)  
✅ Checkbox row selection  
✅ Persistent selection across multiple pages  
✅ Fixed footer paginator (always visible)  
✅ Only the table section is scrollable  

---

## 📌 API Used

Art Institute of Chicago API:

```

[https://api.artic.edu/api/v1/artworks?page=1](https://api.artic.edu/api/v1/artworks?page=1)

```

Each page returns artwork details along with pagination info.

---

## 📊 Displayed Fields

The table shows the following columns:

- Title  
- Place of Origin  
- Artist Display  
- Inscriptions  
- Start Date  
- End Date  

---

## 🗂️ Project Folder Structure

```

artwork-table/
│
├── public/
│
├── src/
│   ├── api/
│   │   └── artworksApi.ts        # API call logic
│   │
│   ├── components/
│   │   └── ArtworkTable.tsx      # Main DataTable component
│   │
│   ├── styles/
│   │   └── ArtworkTable.css      # Styling (scroll + fixed footer)
│   │
│   ├── types/
│   │   └── artwork.ts            # TypeScript interfaces
│   │
│   ├── App.tsx                   # App entry component
│   ├── main.tsx                  # React DOM bootstrap
│   └── App.css
│
├── index.html
├── package.json
├── tsconfig.json
├── vite.config.ts
└── README.md

````

---

## ⚙️ Installation & Setup

Follow these steps to run the project locally:

### 1️⃣ Clone the Repository

```bash
git clone https://github.com/prem1kr/-Artwork-Table-Explorer-React-PrimeReact-.git
cd -Artwork-Table-Explorer-React-PrimeReact-
````

### 2️⃣ Install Dependencies

```bash
npm install
```

### 3️⃣ Start Development Server

```bash
npm run dev
```

The app will run at:

```
http://localhost:5173
```


## 👨‍💻 Author

Developed by **Prem Kumar**

