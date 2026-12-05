# Areej Al-Jabarti · Data Analysis Portfolio

A horizontal, animated portfolio of my Power BI dashboards.

## Add a new dashboard

1. Upload the screenshot to the `images/` folder (for example `images/04-university.png`).
2. Open `projects.js`, copy one project block, paste it at the end of the list and edit it:

```js
  {
    title: 'University Student Performance',
    short: 'University Performance',
    image: 'images/04-university.png',
    question: 'The question this dashboard answers',
    tool: 'Power BI',
    data: 'Where the data comes from',
    insight: 'The key insight'
  }
```

The contents page, page numbers and navigation update automatically.

Navigation: arrow buttons, keyboard arrows, or swipe on mobile. Click a dashboard to view it full size.
