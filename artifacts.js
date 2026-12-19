// Edit this file to update the portfolio. One object per artifact.
// status: "complete" | "planned"
const ARTIFACTS = [
  {
    id: 1,
    title: "This Portfolio Site",
    status: "complete",
    link: "https://trentenmuw.github.io",
    description: "A static portfolio built with plain HTML, CSS and JavaScript, planned and drafted with Claude and deployed on GitHub Pages. It holds a card for every artifact this quarter.",
    reflection: "This artifact was startlingly easy to complete! On one hand I'm guilty of starting late, and on the other I'm almost proud of how it turned out. I can't say proud exactly, because a computer did it for me, so my bar for what I expect from my time with LLMs is immediately raised again. I used Claude Code about a year ago and was surprised by how fast, and also how clunky and slow, it was. Now I'm blown away by how many of those bumps have been smoothed over. I look forward to using it all quarter!",
    ideas: []
  },
  {
    id: 2,
    title: "Continuum",
    status: "complete",
    link: "https://trentenmuw.github.io/continuum/",
    description: "A lifelong timeline that replaces the calendar grid with one continuous line you can zoom from minutes to decades, with category lanes, repeating events, milestones, and .ics/.csv import. It's built with React and TypeScript and keeps all of its data in the browser.",
    reflection: "The biggest lesson for me in this project was the value of front loading my design specifications. It was very obvious to me as soon as I started, and I even remember learning in previous classes that starting work before having a completely finished specifications document is bad practice, but I still needed the reminder. I also feel that I got almost too much help from AI in design choices, and would actually like to make a point of sitting down to face those boring decisions myself, or else lose some part of myself to the automation.",
    ideas: []
  },
  {
    id: 3,
    title: "Power Atlas",
    status: "complete",
    link: "https://trentenmuw.github.io/PowerAtlas/",
    description: "An evidence-first map of documented connections among U.S. public figures: national officials, the Supreme Court and Federal Reserve, governors, the richest Americans and the CEOs of the largest companies. Every connection opens to the sources behind it, a path finder shows how any two people are linked, and an Ask tab lets Claude answer questions using only the dataset. Built with React and TypeScript, it also installs as an offline app. The current data (251 people, 796 relationships) is a test release that still needs human review.",
    reflection: "This was a very prickly topic to build on, because pretty quickly the Epstein factor became the primary connector between a lot of government nodes. That wasn't really my intention, so it was weird to debate including it. Having Claude collect the data was very convenient for a proof of concept, and it made it very obvious that this is something only a human could do for real: there is 10x more context than an AI could scrape together to really have the whole picture. It dawned on me very quickly how difficult it would be to add data to this project, because each addition requires checking a large amount of the existing data, so the task grows very fast. I did carry over what I learned from Continuum and TERRA, like writing the full spec before starting. Would I use it to look up who met with whom? I would spend a week filling out Power Atlas first, but if it was in that data-ready state today, then yes, absolutely.",
    ideas: []
  },
  {
    id: 4,
    title: "Scrawdle",
    status: "complete",
    link: "https://scrawdle.vercel.app",
    description: "A team-built daily drawing game: each day a new prompt is generated for players to draw. Built with Supabase and hosted on Vercel.",
    reflection: "This week my team came up with the idea of a daily drawing game where a new prompt is generated for a user to draw each day. Kevin has effectively taken the lead and walked us through the process of setting up supabase and vercel. We completed a rough draft of a design document and have started work here: https://scrawdle.vercel.app",
    ideas: []
  },
  { id: 5, title: "TERRA: Interactive Earth Archive", status: "complete", link: "https://globe-project-sigma.vercel.app/",
    description: "A partner project: an interactive globe, inspired by earth.nullschool.net, layered with current news, historical data and live feeds. A timeline slider sets the globe to any point in history, and clicking a place opens an AI chat about what happened there at that time.",
    reflection: [
      { date: "Nov 24, 2026", text: "My part of TERRA has been research and bringing in features. From earth.nullschool.net, the wind-map globe that inspired the project, I took the 3D approach it uses to display things like wind direction and country borders; I had Claude take the code straight from nullschool's project and adapt it from there. From Decision Desk HQ, I took the highlighting and the info panel: the region taking up the most space on screen stays in focus while all other regions are dimmed. Google's solutions for showing lots of information on a large canvas were helpful for ideas, but not totally applicable, because their scale is just too large for us. Learning what it means to do 3D was confusing at first, and I had to slow down just to understand what it even means to make something \"3D\". I tried to hack 2D into 3D and learned that I was just... making 3D again. We've also realized that some data is much harder to aggregate and display, especially older data, like weather patterns or traffic data from before the 1800s if we want users to go that far back in time." },
      { date: "Nov 29, 2026", text: "At this point I'm a bit concerned about my own pace of learning, and about how much it slows the project down to bring things back down to my level so I can understand them. I've also seen absolutely absurd projects out in the wild, and I can't help but feel that I'm not even beginning to scratch the surface of what I could be doing with AI. I've since learned there's a term for part of that feeling, \"capability overhang\": the gap between what AI can already do and what people are actually using it for." },
      { date: "Dec 13, 2026", text: "This week my work was the NOAA data refresh, Shackleton's Endurance voyage, and the chat that answers voyage questions from the data. Realizing that old data for flights and shipping was not feasible was a very tough goal to let go of. Building on someone else's code used to be so intimidating, but since AI it has become so much more approachable, and I feel empowered to be able to drop in on any sort of project, even if only as a fly on the wall. I feel very familiar with weather and shipping data now, which was actually one of my main goals, so I'm very happy with that. More than anything, I want TERRA to be a tool for wonder, similar to a globe in a classroom that a kid may look at and wonder, \"Who lives over there? Is it hot?\" I would like our project to answer the questions a child would likely have, and less so the questions an adult might have about where to eat or the fastest route from A to B." }
    ],
    // Demo video, shown above the updates.
    video: { date: "Dec 16, 2026", src: "videos/terra-demo.mp4", caption: "TERRA demo" },
    // Updates, newest first. Each can have its own screenshots.
    progress: [
      {
        date: "Dec 13, 2026",
        items: [
          "My partner added a live Flights page (aircraft positions from the free adsb.fi feed), fold-away panels, a RANDOM DATE button, and famous trade routes (the Silk Road, the Indian Ocean spice trade and the Trans-Saharan routes) that are drawn on the globe when you ask the AI about them.",
          "Fixed the Flights page: it asked for map tiles faster than the feed allows, so most requests were refused. It now paces its requests and opens over Europe instead of an empty sky. A live check showed 328 aircraft.",
          "Trade routes now also appear whenever the timeline is inside their years, and they're listed under \"Near this date\".",
          "Small-screen fixes for the Flights page and the RANDOM DATE button.",
          "My work: I refreshed NOAA's event data (no new events, 6 corrected records).",
          "The Titanic voyage from the last update is merged and live.",
          "My work: I added Shackleton's Endurance voyage (1914–16): 63 positions from Shackleton's book South, Worsley's log and the 2022 report on the wreck. Where no positions survive, the line is faint and dashed, and where sources disagree, both are shown.",
          "My work, in review: the chat answers Titanic and Endurance questions straight from the voyage data, without sending them to the AI model, so it can't make up positions.",
          "Next: merge the voyage chat, then test on a real phone and in Safari and Firefox."
        ],
        gallery: [
          { src: "images/terra/dec13-endurance-route.jpg", caption: "The Endurance's drift track and boat journeys, 21 November 1915" },
          { src: "images/terra/dec13-endurance-sinking.jpg", caption: "Sinking card with Worsley's logged position and its sources" },
          { src: "images/terra/dec13-endurance-wreck-phone.jpg", caption: "The Endurance wreck card on a phone" },
          { src: "images/terra/dec13-voyage-chat-phone.jpg", caption: "The chat answering a voyage question from the data, on a phone (in review)" }
        ]
      },
      {
        date: "Dec 6, 2026",
        items: [
          "My partner added a real AI chat on Groq's free tier. It now looks up NOAA's 9,124 disaster records itself, so every date, magnitude and death toll comes from the data, and it lists the records it used. We also fixed a security issue where the AI's replies were inserted into the page as raw HTML.",
          "My work: I checked that the globe shows data correctly. Decoded NOAA weather matched real readings at 47 airports (typically within 2.2 °C and 1.8 m/s of wind), and 12 famous events sit within 11 km of their published locations. The check also caught that the Explore page's wind was still fake placeholder data.",
          "My work: I switched the Explore globe to real NOAA wind, from 2021 up to 16 days ahead, hidden rather than made up outside that range. The page now opens on today's date.",
          "Both pages now work on phones, tablets and in landscape: a floating chat button, a collapsible layer menu and pinch-to-zoom.",
          "A calmer Explore page: removed decorative animations, a button that did nothing, and all sample data. Every number on the page now comes from a real source. I worked on some of these UI updates.",
          "In review: the Titanic's 1912 voyage, built from the US and British inquiries, published track reconstructions and the wreck survey. Every point is labelled recorded, reconstructed or approximate, and links to its sources.",
          "Next: merge the Titanic layer, test on a real phone and in Safari and Firefox, and add more well-documented voyages."
        ],
        gallery: [
          { src: "images/terra/dec6-explore-today.jpg", caption: "The calmer Explore page: real wind and NOAA events, no sample data" },
          { src: "images/terra/dec6-phone-explore.jpg", caption: "Explore on a phone after the mobile fixes" },
          { src: "images/terra/dec6-phone-chat.jpg", caption: "The AI chat on a phone, answering from NOAA's records" },
          { src: "images/terra/dec6-titanic-route.jpg", caption: "The Titanic's route on 14 April 1912 (in review)" },
          { src: "images/terra/dec6-titanic-collision.jpg", caption: "Collision card, with its certainty label and sources (in review)" },
          { src: "images/terra/dec6-titanic-wreck.jpg", caption: "The wreck site at 40× zoom (in review)" }
        ]
      },
      {
        date: "Nov 29, 2026",
        items: [
          "Moved the globe from d3 and a 2D canvas to three.js on the GPU, keeping the nullschool-style look and still with no build step.",
          "Added a live weather page with 16 layers (wind at several heights, temperature, moisture, pressure, NASA true colour and observed rain), a 16-day forecast slider, animated wind particles, and hover/click readouts. The data comes straight from NOAA and NASA in the browser, at no cost.",
          "In review: 9,124 real earthquakes, eruptions and tsunamis from NOAA NCEI (4360 BCE to today), shown on the globe by date. The chat can now answer questions like \"deadliest earthquakes in Japan\" using rules, with no AI model yet.",
          "Next: test on phones and other browsers, pick a free approach for the AI chat, and replace the sample stats in the side panels."
        ],
        gallery: [
          { src: "images/terra/globe.jpg", caption: "The Explore globe, now rendered with three.js" },
          { src: "images/terra/hover-outline.jpg", caption: "Zoomed in: hovered country outlined, with a click readout" },
          { src: "images/terra/weather-readout.jpg", caption: "Weather page: live surface wind with a pinned readout" },
          { src: "images/terra/wind-particles.png", caption: "Animated wind particles over the North Atlantic" },
          { src: "images/terra/nasa-true-colour.jpg", caption: "NASA true-colour daily imagery layer" },
          { src: "images/terra/events-krakatau-1883.jpg", caption: "Event markers with the timeline set to Krakatau, 1883 (in review)" }
        ]
      }
    ],
    ideas: [
      "Data layers for weather and geology, ocean currents and depth, population, major events, famous people, contested borders, flights and shipping.",
      "Animated pathways for specific events, like the spice trade.",
      "A random time generator that picks a date and place and opens the chat for it.",
      "Borders that light up and live data on hover, plus the nearest city on click."
    ] }
];
