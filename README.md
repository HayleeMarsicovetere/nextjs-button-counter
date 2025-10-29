Project title: nextjs-button-counter
This is a basic Next.js web app that uses Counter component. The counter shows the current count, with buttons for increasing, decreasing and refreshing the count number. This is built using the Next.js App Router and react state with useState.

Run Locally:
npm install - install dependencies
npm run dev - start dev server
http://localhost:3000 -to open in your browser

Build for Production
npm run build --create build
npm start --start in server

MVP Checklist:

1. counter component- displays current count with 3 buttons (increment(count+1), decrement(count-1), reset(count=0))
2. props - counter used with intialCount with a default of 0
3. state managemnet- UseState is used to track count and step with decrement disabled if count goes below 0.
4. accessibility- interactive controls have <button> elements
5. Quality- clean layout, easy to read with no run-time errors

Known issues / limitations
negative values are not supported
no advanced layout with styling minimal
