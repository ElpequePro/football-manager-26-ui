# Football Manager 26 Webapp TODO

This is a simplified webapp UI for Football Manager 26, focusing on team management features without complex match simulation logic. Below is a detailed list of features and components the app should include, formatted as a checklist.

## Core Features
- [ ] **Portal/Home Dashboard**: Main hub displaying team overview, recent news, unread messages, and quick access to key sections (squad, calendar, tactics).
  - [ ] Implement team overview widget (current form, league position).
  - [ ] Add news feed section with latest updates.
  - [ ] Display unread messages count.
  - [ ] Quick links to squad, calendar, and tactics pages.
- [ ] **Squad Management**:
  - [ ] View first team lineup with player positions and basic stats.
  - [ ] Player profiles: Overview, personal details, career history, performance stats, and comparison tool.
  - [ ] Search functionality to find players across leagues.
  - [ ] Add player transfer options (basic buy/sell interface).
- [ ] **Calendar**: Display upcoming fixtures, training sessions, and events. Allow viewing by week/month.
  - [ ] Implement calendar view with filters (fixtures, training).
  - [ ] Add event details popup/modal.
  - [ ] Navigation between weeks/months.
- [ ] **Tactics and Formations**:
  - [ ] View and edit team formations (in-possession and out-of-possession).
  - [ ] Set tactical styles and instructions for flanks, midfield, etc.
  - [ ] Role assignments for players.
  - [ ] Save and load preset tactics.
- [ ] **League Table**: Display current standings for selected leagues (e.g., England Premier League, La Liga).
  - [ ] Dropdown to select league.
  - [ ] Sortable table with team stats (points, goals, etc.).
- [ ] **News Feed**: Aggregated news related to the team, players, and league.
  - [ ] Fetch and display news articles.
  - [ ] Categorize news (team, league, transfers).
- [ ] **Messages**: Inbox for in-game messages (e.g., from scouts, board, etc.).
  - [ ] List messages with sender and date.
  - [ ] Mark as read/unread.
  - [ ] Compose and send replies (mocked).
- [ ] **Scouting/FMpedia**: Basic player database with stats, allowing browsing and filtering.
  - [ ] Search and filter players by position, league, attributes.
  - [ ] Detailed player stats and history.

## UI/UX Enhancements
- [ ] Responsive design for desktop and mobile.
- [ ] Dark/light mode toggle.
- [ ] Navigation bar with links to main sections.
- [ ] Loading states and error handling for data fetching.
- [ ] Consistent styling using Tailwind CSS (based on existing setup).
- [ ] Add animations and transitions for better UX.
- [ ] Implement breadcrumbs for navigation.

## Data Integration
- [ ] Static JSON data for leagues, players, and tables (as seen in src/data/).
- [ ] No backend; all data is pre-loaded or mocked.
- [ ] Expand data sources for more leagues/clubs if needed.
- [ ] Add data validation and error handling for JSON files.

## Additional Ideas (Low Priority)
- [ ] Player transfer market simulation (basic buy/sell without economics).
- [ ] Training focus adjustments.
- [ ] Team reports and analytics (simple charts for performance).
- [ ] Add user preferences/settings page.
- [ ] Implement basic notifications for events.

Prioritize building out the existing page structures (portal, squad, player, calendar) with full functionality before adding new features.
