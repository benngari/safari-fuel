# Safari Fuel
Kenya trip fuel calculator. Plain HTML, CSS and JavaScript, no build step.

## Run
Open the folder in VS Code, then run `npx serve .` (or use the Live Server extension).

## Google Maps (optional)
Put your key in `config.js`. Restrict it by website address before pushing to GitHub.

## Update prices
Edit `data.js` after EPRA's review (new prices start on the 15th).

## GitHub
    git init
    git add .
    git commit -m "Safari Fuel"
    git branch -M main
    git remote add origin https://github.com/YOUR_NAME/safari-fuel.git
    git push -u origin main

## Deploy
- Vercel: Add New Project, import the repo, preset "Other", Deploy.
- Render: New, Static Site, import the repo, publish directory `.`, leave build command empty.
"# safari-fuel" 
