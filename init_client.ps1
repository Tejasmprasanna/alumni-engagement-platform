$ErrorActionPreference = "Stop"
# Clear any previous client dir if it exists/is empty
if (Test-Path -Path "client") {
    Remove-Item -Recurse -Force "client"
}
npm create vite@latest client -- --template react --yes
cd client
npm install
npm install axios react-router-dom lucide-react recharts date-fns
npm install -D tailwindcss postcss autoprefixer
npx tailwindcss init -p
