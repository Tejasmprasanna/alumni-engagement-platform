$ErrorActionPreference = "Stop"
echo n | npx create-vite@latest client --template react
cd client
npm install
npm install axios react-router-dom lucide-react recharts date-fns
npm install -D tailwindcss postcss autoprefixer
npx tailwindcss init -p
