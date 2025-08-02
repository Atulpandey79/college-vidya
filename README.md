🎓 College Vidya Clone – MBA Programs Finder
A Next.js-based web application that replicates the core features of the College Vidya platform, allowing students to explore, filter, and compare MBA programs dynamically. The project is designed with a clean, modern UI for an enhanced user experience.

🚀 Features
✅ Dynamic University Listing – Fetches courses from a live API and displays them in a clean grid format.
✅ Filter Options – Allows filtering by course duration and program type.
✅ Comparison Tool – Compare up to 3 universities side by side.
✅ Interactive Popups – Uses ShadCN/UI-powered dialogs for:
                      - Comparing selected universities
                      - Successful application submission feedback
✅ Responsive Layout – Optimized for mobile, tablet, and desktop devices.
✅ Minimalist Design – Inspired by the real College Vidya website for a familiar user flow.

🛠️ Tech Stack
- Framework: Next.js (App Router)
- Language: TypeScript
- Styling: Tailwind CSS
- UI Components: ShadCN/UI
- Utility Libraries: clsx, tailwind-merge
- Deployment: Netlify

📂 Project Structure
php
Copy
Edit
college-vidya-clone/
│
├── app/
│   ├── components/        # Reusable components (CollegeCard, CollegeList, Dialogs)
│   ├── apply/             # Application form pages
│   ├── lib/               # Utility functions
│   ├── globals.css        # Global styles
│   └── layout.tsx         # Root layout
│
├── node_modules/          # Dependencies
├── package.json
├── tailwind.config.js
├── tsconfig.json
├── components.json
└── README.md              # Project documentation

⚙️ Setup Instructions
Follow these steps to run the project locally:

1️⃣ Clone the Repository
bash
Copy
Edit
git clone https://github.com/YOUR_USERNAME/college-vidya-clone.git
cd college-vidya-clone
2️⃣ Install Dependencies
bash
Copy
Edit
npm install
3️⃣ Start Development Server
bash
Copy
Edit
npm run dev
Now visit http://localhost:3000 in your browser.

4️⃣ Build for Production
bash
Copy
Edit
npm run build
npm start

💡 Thought Process & Design Inspiration
- Designed to replicate College Vidya’s simplified course selection flow.
- Focused on minimal clicks to explore, compare, and apply for courses.
- Used ShadCN/UI dialogs for a polished, professional user experience.
- Color palette and layout were inspired by modern education platforms to keep the UI intuitive.

🚀 Deployment on Netlify
Push the project to a GitHub repository:
bash
Copy
Edit
git init
git add .
git commit -m "Initial commit"
git branch -M main
git remote add origin https://github.com/YOUR_USERNAME/college-vidya-clone.git
git push -u origin main
Go to Netlify, create a new site, and connect your GitHub repo.

Use:
    - Build command: npm run build
    - Publish directory: .next

Deploy and get your live URL instantly.

👨‍💻 Author
Your Name: Atul Kumar Pandey

GitHub: https://github.com/Atulpandey79

LinkedIn: https://www.linkedin.com/in/atul-pandey-649564a4/