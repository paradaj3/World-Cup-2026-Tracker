const STORAGE_KEY = "wc2026-tracker-v1";

const FLAGS = {
  "Algeria": "🇩🇿",
  "Argentina": "🇦🇷",
  "Australia": "🇦🇺",
  "Austria": "🇦🇹",
  "Belgium": "🇧🇪",
  "Bosnia & Herzegovina": "🇧🇦",
  "Brazil": "🇧🇷",
  "Canada": "🇨🇦",
  "Cape Verde": "🇨🇻",
  "Colombia": "🇨🇴",
  "Croatia": "🇭🇷",
  "Curaçao": "🇨🇼",
  "Czechia": "🇨🇿",
  "DR Congo": "🇨🇩",
  "Ecuador": "🇪🇨",
  "Egypt": "🇪🇬",
  "England": "🏴",
  "France": "🇫🇷",
  "Germany": "🇩🇪",
  "Ghana": "🇬🇭",
  "Haiti": "🇭🇹",
  "Iran": "🇮🇷",
  "Iraq": "🇮🇶",
  "Ivory Coast": "🇨🇮",
  "Japan": "🇯🇵",
  "Jordan": "🇯🇴",
  "Mexico": "🇲🇽",
  "Morocco": "🇲🇦",
  "Netherlands": "🇳🇱",
  "New Zealand": "🇳🇿",
  "Norway": "🇳🇴",
  "Panama": "🇵🇦",
  "Paraguay": "🇵🇾",
  "Portugal": "🇵🇹",
  "Qatar": "🇶🇦",
  "Saudi Arabia": "🇸🇦",
  "Scotland": "🏴",
  "Senegal": "🇸🇳",
  "South Africa": "🇿🇦",
  "South Korea": "🇰🇷",
  "Spain": "🇪🇸",
  "Sweden": "🇸🇪",
  "Switzerland": "🇨🇭",
  "Tunisia": "🇹🇳",
  "Turkey": "🇹🇷",
  "USA": "🇺🇸",
  "Uruguay": "🇺🇾",
  "Uzbekistan": "🇺🇿"
};

const FIFA_RANK = {
  "Spain": 1, "France": 3, "England": 4, "Brazil": 5, "Portugal": 6, "Netherlands": 7,
  "Argentina": 8, "Belgium": 9, "Croatia": 10, "Germany": 11, "USA": 14, "Mexico": 15,
  "Uruguay": 16, "Morocco": 17, "Senegal": 19, "Japan": 20, "Iran": 21, "Switzerland": 22,
  "South Korea": 23, "Austria": 24, "Colombia": 25, "Ecuador": 26, "Canada": 27,
  "Norway": 29, "Panama": 30, "Australia": 32, "Turkey": 35, "Paraguay": 39,
  "Sweden": 41, "Qatar": 48, "Ivory Coast": 52, "Algeria": 55, "Iraq": 58,
  "Saudi Arabia": 60, "South Africa": 61, "Czechia": 62, "Tunisia": 65,
  "Cape Verde": 68, "Bosnia & Herzegovina": 71, "Ghana": 72, "Haiti": 75,
  "Uzbekistan": 79, "Curaçao": 83, "New Zealand": 85, "Jordan": 86, "Egypt": 88,
  "DR Congo": 89
};

const GROUPS = [
  group("A", "#cf372d", ["Mexico", "South Africa", "South Korea", "Czechia"], [
    ["Jun 11", "Mexico", "South Africa"],
    ["Jun 11", "South Korea", "Czechia"],
    ["Jun 18", "Mexico", "South Korea"],
    ["Jun 18", "South Africa", "Czechia"],
    ["Jun 24", "Mexico", "Czechia"],
    ["Jun 24", "South Korea", "South Africa"]
  ]),
  group("B", "#ef7d16", ["Canada", "Switzerland", "Qatar", "Bosnia & Herzegovina"], [
    ["Jun 12", "Canada", "Bosnia & Herzegovina"],
    ["Jun 13", "Switzerland", "Qatar"],
    ["Jun 18", "Canada", "Qatar"],
    ["Jun 18", "Switzerland", "Bosnia & Herzegovina"],
    ["Jun 24", "Switzerland", "Canada"],
    ["Jun 24", "Bosnia & Herzegovina", "Qatar"]
  ]),
  group("C", "#f39c12", ["Brazil", "Morocco", "Scotland", "Haiti"], [
    ["Jun 13", "Brazil", "Morocco"],
    ["Jun 13", "Haiti", "Scotland"],
    ["Jun 19", "Scotland", "Morocco"],
    ["Jun 19", "Brazil", "Haiti"],
    ["Jun 24", "Scotland", "Brazil"],
    ["Jun 24", "Morocco", "Haiti"]
  ]),
  group("D", "#27ae60", ["USA", "Australia", "Paraguay", "Turkey"], [
    ["Jun 12", "USA", "Paraguay"],
    ["Jun 13", "Australia", "Turkey"],
    ["Jun 19", "USA", "Australia"],
    ["Jun 19", "Turkey", "Paraguay"],
    ["Jun 25", "Turkey", "USA"],
    ["Jun 25", "Paraguay", "Australia"]
  ]),
  group("E", "#1abc9c", ["Germany", "Ecuador", "Ivory Coast", "Curaçao"], [
    ["Jun 14", "Germany", "Curaçao"],
    ["Jun 14", "Ivory Coast", "Ecuador"],
    ["Jun 20", "Germany", "Ivory Coast"],
    ["Jun 20", "Ecuador", "Curaçao"],
    ["Jun 25", "Ecuador", "Germany"],
    ["Jun 25", "Curaçao", "Ivory Coast"]
  ]),
  group("F", "#2e86c1", ["Netherlands", "Japan", "Tunisia", "Sweden"], [
    ["Jun 14", "Netherlands", "Japan"],
    ["Jun 14", "Sweden", "Tunisia"],
    ["Jun 20", "Netherlands", "Sweden"],
    ["Jun 21", "Japan", "Tunisia"],
    ["Jun 25", "Japan", "Sweden"],
    ["Jun 25", "Tunisia", "Netherlands"]
  ]),
  group("G", "#8e44ad", ["Belgium", "Iran", "Egypt", "New Zealand"], [
    ["Jun 15", "Belgium", "Egypt"],
    ["Jun 15", "Iran", "New Zealand"],
    ["Jun 21", "Belgium", "Iran"],
    ["Jun 21", "New Zealand", "Egypt"],
    ["Jun 26", "Egypt", "Iran"],
    ["Jun 26", "New Zealand", "Belgium"]
  ]),
  group("H", "#e91e63", ["Spain", "Uruguay", "Saudi Arabia", "Cape Verde"], [
    ["Jun 15", "Spain", "Cape Verde"],
    ["Jun 15", "Saudi Arabia", "Uruguay"],
    ["Jun 21", "Spain", "Saudi Arabia"],
    ["Jun 21", "Uruguay", "Cape Verde"],
    ["Jun 26", "Cape Verde", "Saudi Arabia"],
    ["Jun 26", "Uruguay", "Spain"]
  ]),
  group("I", "#00a8b5", ["France", "Senegal", "Norway", "Iraq"], [
    ["Jun 16", "France", "Senegal"],
    ["Jun 16", "Iraq", "Norway"],
    ["Jun 22", "France", "Iraq"],
    ["Jun 22", "Norway", "Senegal"],
    ["Jun 26", "Norway", "France"],
    ["Jun 26", "Senegal", "Iraq"]
  ]),
  group("J", "#ff5722", ["Argentina", "Austria", "Algeria", "Jordan"], [
    ["Jun 16", "Argentina", "Algeria"],
    ["Jun 17", "Austria", "Jordan"],
    ["Jun 22", "Argentina", "Austria"],
    ["Jun 22", "Jordan", "Algeria"],
    ["Jun 27", "Jordan", "Argentina"],
    ["Jun 27", "Algeria", "Austria"]
  ]),
  group("K", "#009688", ["Portugal", "Colombia", "Uzbekistan", "DR Congo"], [
    ["Jun 17", "Portugal", "DR Congo"],
    ["Jun 17", "Uzbekistan", "Colombia"],
    ["Jun 23", "Portugal", "Uzbekistan"],
    ["Jun 23", "Colombia", "DR Congo"],
    ["Jun 27", "Colombia", "Portugal"],
    ["Jun 27", "DR Congo", "Uzbekistan"]
  ]),
  group("L", "#3f51b5", ["England", "Croatia", "Panama", "Ghana"], [
    ["Jun 17", "England", "Croatia"],
    ["Jun 17", "Ghana", "Panama"],
    ["Jun 23", "England", "Ghana"],
    ["Jun 23", "Panama", "Croatia"],
    ["Jun 27", "Panama", "England"],
    ["Jun 27", "Croatia", "Ghana"]
  ])
];

const R32 = [
  ["73", "RUA", "RUB"],
  ["74", "WE", "3:ABCDF"],
  ["75", "WF", "RUC"],
  ["76", "WC", "RUF"],
  ["77", "WI", "3:CDFGH"],
  ["78", "RUE", "RUI"],
  ["79", "WA", "3:CEFHI"],
  ["80", "WL", "3:EHIJK"],
  ["81", "WD", "3:BEFIJ"],
  ["82", "WG", "3:AEHIJ"],
  ["83", "RUK", "RUL"],
  ["84", "WH", "RUJ"],
  ["85", "WB", "3:EFGIJ"],
  ["86", "WJ", "RUH"],
  ["87", "WK", "3:DEIJL"],
  ["88", "RUD", "RUG"]
];

const ROUNDS = [
  { key: "r32", label: "Round of 32", count: 16 },
  { key: "r16", label: "Round of 16", count: 8 },
  { key: "qf", label: "Quarterfinals", count: 4 },
  { key: "sf", label: "Semifinals", count: 2 },
  { key: "third", label: "3rd Place", count: 1 },
  { key: "final", label: "Final", count: 1 }
];

let state = loadState();
let computed = null;

function group(letter, color, teams, matches) {
  return {
    letter,
    color,
    teams,
    matches: matches.map((match, index) => ({
      id: `${letter}${index + 1}`,
      date: match[0],
      home: match[1],
      away: match[2]
    }))
  };
}

function defaultState() {
  return { groupScores: {}, fairPlay: {}, knockout: {} };
}

function loadState() {
  try {
    return { ...defaultState(), ...JSON.parse(localStorage.getItem(STORAGE_KEY) || "{}") };
  } catch {
    return defaultState();
  }
}

function saveState() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
}

function teamName(name) {
  if (!name) return "TBD";
  return `${FLAGS[name] ? `<span class="flag">${FLAGS[name]}</span>` : ""}${name}`;
}

function parseScore(value) {
  if (value === "" || value === null || value === undefined) return null;
  const num = Number(value);
  return Number.isInteger(num) && num >= 0 ? num : null;
}

function getMatchScore(id) {
  const score = state.groupScores[id] || {};
  return { home: parseScore(score.home), away: parseScore(score.away) };
}

function scoreComplete(score) {
  return score.home !== null && score.away !== null;
}

function baseStats(name, letter) {
  return {
    team: name,
    group: letter,
    played: 0,
    wins: 0,
    draws: 0,
    losses: 0,
    gf: 0,
    ga: 0,
    gd: 0,
    pts: 0,
    fairPlay: Number(state.fairPlay[name] || 0),
    fifaRank: FIFA_RANK[name] || 999,
    unresolved: false
  };
}

function calculateGroup(groupData) {
  const stats = Object.fromEntries(groupData.teams.map(team => [team, baseStats(team, groupData.letter)]));
  const playedMatches = [];

  groupData.matches.forEach(match => {
    const score = getMatchScore(match.id);
    if (!scoreComplete(score)) return;

    const home = stats[match.home];
    const away = stats[match.away];
    home.played += 1;
    away.played += 1;
    home.gf += score.home;
    home.ga += score.away;
    away.gf += score.away;
    away.ga += score.home;

    if (score.home > score.away) {
      home.wins += 1;
      away.losses += 1;
      home.pts += 3;
    } else if (score.home < score.away) {
      away.wins += 1;
      home.losses += 1;
      away.pts += 3;
    } else {
      home.draws += 1;
      away.draws += 1;
      home.pts += 1;
      away.pts += 1;
    }

    playedMatches.push({
      homeTeam: match.home,
      awayTeam: match.away,
      homeScore: score.home,
      awayScore: score.away
    });
  });

  Object.values(stats).forEach(team => {
    team.gd = team.gf - team.ga;
  });

  return rankTeams(Object.values(stats), playedMatches);
}

function rankTeams(teams, matches) {
  const byPoints = groupBy(teams, team => String(team.pts));
  const points = Object.keys(byPoints).map(Number).sort((a, b) => b - a);
  return points.flatMap(point => rankTiedSubset(byPoints[point], matches));
}

function rankTiedSubset(teams, matches) {
  if (teams.length <= 1) return teams;
  const h2h = h2hStats(teams, matches);
  const sorted = [...teams].sort((a, b) =>
    h2h[b.team].pts - h2h[a.team].pts ||
    h2h[b.team].gd - h2h[a.team].gd ||
    h2h[b.team].gf - h2h[a.team].gf
  );

  const h2hGroups = groupSequential(sorted, team => `${h2h[team.team].pts}|${h2h[team.team].gd}|${h2h[team.team].gf}`);
  if (h2hGroups.length === 1) {
    return overallSort(teams);
  }

  return h2hGroups.flatMap(group => {
    if (group.length === 1) return group;
    return overallSort(group);
  });
}

function h2hStats(teams, matches) {
  const names = new Set(teams.map(team => team.team));
  const stats = Object.fromEntries(teams.map(team => [team.team, { pts: 0, gf: 0, ga: 0, gd: 0 }]));

  matches.forEach(match => {
    if (!names.has(match.homeTeam) || !names.has(match.awayTeam)) return;
    const home = stats[match.homeTeam];
    const away = stats[match.awayTeam];
    home.gf += match.homeScore;
    home.ga += match.awayScore;
    away.gf += match.awayScore;
    away.ga += match.homeScore;

    if (match.homeScore > match.awayScore) home.pts += 3;
    else if (match.homeScore < match.awayScore) away.pts += 3;
    else {
      home.pts += 1;
      away.pts += 1;
    }
  });

  Object.values(stats).forEach(team => {
    team.gd = team.gf - team.ga;
  });

  return stats;
}

function overallSort(teams) {
  const sorted = [...teams].sort((a, b) =>
    b.gd - a.gd ||
    b.gf - a.gf ||
    a.fairPlay - b.fairPlay ||
    a.fifaRank - b.fifaRank ||
    a.team.localeCompare(b.team)
  );

  for (let i = 1; i < sorted.length; i += 1) {
    const prev = sorted[i - 1];
    const curr = sorted[i];
    if (prev.pts === curr.pts && prev.gd === curr.gd && prev.gf === curr.gf &&
      prev.fairPlay === curr.fairPlay && prev.fifaRank === curr.fifaRank) {
      prev.unresolved = true;
      curr.unresolved = true;
    }
  }

  return sorted;
}

function groupBy(items, getKey) {
  return items.reduce((map, item) => {
    const key = getKey(item);
    map[key] = map[key] || [];
    map[key].push(item);
    return map;
  }, {});
}

function groupSequential(items, getKey) {
  const groups = [];
  items.forEach(item => {
    const key = getKey(item);
    const last = groups[groups.length - 1];
    if (last && last.key === key) last.items.push(item);
    else groups.push({ key, items: [item] });
  });
  return groups.map(group => group.items);
}

function calculateTournament() {
  const groups = {};
  GROUPS.forEach(groupData => {
    groups[groupData.letter] = calculateGroup(groupData);
  });

  const third = GROUPS.map(groupData => groups[groupData.letter][2]).sort((a, b) =>
    b.pts - a.pts ||
    b.gd - a.gd ||
    b.gf - a.gf ||
    a.fairPlay - b.fairPlay ||
    a.fifaRank - b.fifaRank ||
    a.team.localeCompare(b.team)
  );

  const qualifiers = {};
  GROUPS.forEach(groupData => {
    qualifiers[`W${groupData.letter}`] = groups[groupData.letter][0];
    qualifiers[`RU${groupData.letter}`] = groups[groupData.letter][1];
  });
  third.slice(0, 8).forEach(team => {
    qualifiers[`3${team.group}`] = team;
  });

  return { groups, third, qualifiers, bracket: calculateBracket(qualifiers) };
}

function calculateBracket(qualifiers) {
  const thirdAssignment = assignThirdSlots(qualifiers);
  const rounds = { r32: [], r16: [], qf: [], sf: [], third: [], final: [] };

  R32.forEach(([number, a, b], index) => {
    const match = makeKnockoutMatch("r32", index, `Match ${number}`, resolveSlot(a, qualifiers, thirdAssignment, index), resolveSlot(b, qualifiers, thirdAssignment, index));
    rounds.r32.push(match);
  });

  rounds.r16 = pairFromWinners("r16", "Round of 16", rounds.r32);
  rounds.qf = pairFromWinners("qf", "Quarterfinal", rounds.r16);
  rounds.sf = pairFromWinners("sf", "Semifinal", rounds.qf);
  rounds.final = [makeKnockoutMatch("final", 0, "Final", winnerOf(rounds.sf[0]), winnerOf(rounds.sf[1]))];
  rounds.third = [makeKnockoutMatch("third", 0, "3rd Place Match", loserOf(rounds.sf[0]), loserOf(rounds.sf[1]))];

  return rounds;
}

function assignThirdSlots(qualifiers) {
  const thirdSlots = R32.map((match, index) => {
    const slot = match.find(item => item.startsWith("3:"));
    return slot ? { index, options: slot.slice(2).split("").map(letter => `3${letter}`) } : null;
  }).filter(Boolean);
  const available = new Set(Object.keys(qualifiers).filter(key => key.startsWith("3")));
  const assignment = {};

  function backtrack(slotIndex, used) {
    if (slotIndex === thirdSlots.length) return true;
    const slot = thirdSlots[slotIndex];
    const options = slot.options.filter(option => available.has(option) && !used.has(option));
    options.sort((a, b) => slotAvailability(a) - slotAvailability(b));

    for (const option of options) {
      assignment[slot.index] = option;
      used.add(option);
      if (backtrack(slotIndex + 1, used)) return true;
      used.delete(option);
      delete assignment[slot.index];
    }
    return false;
  }

  function slotAvailability(teamKey) {
    return thirdSlots.filter(slot => slot.options.includes(teamKey)).length;
  }

  backtrack(0, new Set());
  return assignment;
}

function resolveSlot(slot, qualifiers, thirdAssignment, matchIndex) {
  if (slot.startsWith("3:")) {
    return qualifiers[thirdAssignment[matchIndex]] || null;
  }
  return qualifiers[slot] || null;
}

function pairFromWinners(key, label, previous) {
  const matches = [];
  for (let i = 0; i < previous.length; i += 2) {
    matches.push(makeKnockoutMatch(key, i / 2, `${label} ${i / 2 + 1}`, winnerOf(previous[i]), winnerOf(previous[i + 1])));
  }
  return matches;
}

function winnerOf(match) {
  return match ? match.winner : null;
}

function loserOf(match) {
  if (!match || !match.teamA || !match.teamB || !match.winner) return null;
  return match.winner.team === match.teamA.team ? match.teamB : match.teamA;
}

function makeKnockoutMatch(round, index, label, teamA, teamB) {
  const id = `${round}-${index}`;
  const saved = state.knockout[id] || {};
  const scoreA = parseScore(saved.a);
  const scoreB = parseScore(saved.b);
  let winner = null;

  if (teamA && teamB && scoreA !== null && scoreB !== null) {
    if (scoreA > scoreB) winner = teamA;
    else if (scoreB > scoreA) winner = teamB;
    else if (saved.winner === teamA.team) winner = teamA;
    else if (saved.winner === teamB.team) winner = teamB;
  }

  return { id, round, index, label, teamA, teamB, scoreA, scoreB, winner };
}

function render() {
  computed = calculateTournament();
  renderGroups();
  renderThirdPlace();
  renderBracket();
  renderSummary();
}

function renderGroups() {
  const grid = document.getElementById("groupsGrid");
  const template = document.getElementById("groupTemplate");
  grid.innerHTML = "";

  GROUPS.forEach(groupData => {
    const node = template.content.firstElementChild.cloneNode(true);
    node.style.setProperty("--accent", groupData.color);
    node.querySelector(".group-letter").textContent = groupData.letter;
    node.querySelector(".group-label strong").textContent = `GROUP ${groupData.letter}`;

    const matchList = node.querySelector(".match-list");
    groupData.matches.forEach(match => {
      const score = state.groupScores[match.id] || {};
      const row = document.createElement("div");
      row.className = "match-row";
      row.innerHTML = `
        <span class="match-date">${match.date}</span>
        <span class="match-teams">${teamName(match.home)} <span class="team-lite">vs</span> ${teamName(match.away)}</span>
        <span class="score-boxes">
          <input type="number" min="0" inputmode="numeric" aria-label="${match.home} score" data-score="${match.id}" data-side="home" value="${score.home ?? ""}">
          <span>:</span>
          <input type="number" min="0" inputmode="numeric" aria-label="${match.away} score" data-score="${match.id}" data-side="away" value="${score.away ?? ""}">
        </span>
      `;
      matchList.appendChild(row);
    });

    const standings = node.querySelector(".standings-list");
    computed.groups[groupData.letter].forEach((team, index) => {
      const row = document.createElement("div");
      row.className = `standing-row ${index < 2 ? "qualify" : index === 2 ? "possible" : "out"}`;
      row.innerHTML = `
        <span class="rank-dot rank-${index + 1}">${index + 1}</span>
        <span class="team-cell">${teamName(team.team)}</span>
        <span class="num-cell">${team.pts}</span>
        <span class="num-cell">${team.gd}</span>
        <span class="num-cell">${team.gf}</span>
        <span class="num-cell"><input class="fair-play-input" type="number" min="0" inputmode="numeric" aria-label="${team.team} fair play deductions" data-fair-play="${team.team}" value="${state.fairPlay[team.team] ?? 0}"></span>
      `;
      standings.appendChild(row);
    });

    if (computed.groups[groupData.letter].some(team => team.unresolved)) {
      const note = document.createElement("div");
      note.className = "tie-note";
      note.textContent = "Tie still unresolved after ranking fallback; drawing lots/manual judgment may be needed.";
      standings.appendChild(note);
    }

    grid.appendChild(node);
  });
}

function renderThirdPlace() {
  const body = document.getElementById("thirdPlaceBody");
  body.innerHTML = "";
  computed.third.forEach((team, index) => {
    const row = document.createElement("tr");
    const advances = index < 8;
    row.innerHTML = `
      <td>${index + 1}</td>
      <td>${teamName(team.team)}</td>
      <td>${team.group}</td>
      <td>${team.pts}</td>
      <td>${team.gd}</td>
      <td>${team.gf}</td>
      <td><span class="status-pill ${advances ? "status-in" : "status-out"}">${advances ? "Advance" : "Out"}</span></td>
    `;
    body.appendChild(row);
  });
}

function renderBracket() {
  const grid = document.getElementById("bracketGrid");
  grid.innerHTML = "";

  ROUNDS.forEach(round => {
    const column = document.createElement("div");
    column.className = "bracket-round";
    column.innerHTML = `<div class="round-title">${round.label}</div>`;
    computed.bracket[round.key].forEach(match => column.appendChild(renderKnockoutMatch(match)));
    grid.appendChild(column);
  });
}

function renderKnockoutMatch(match) {
  const card = document.createElement("article");
  card.className = "ko-match";
  const saved = state.knockout[match.id] || {};
  const tied = match.teamA && match.teamB && match.scoreA !== null && match.scoreB !== null && match.scoreA === match.scoreB;
  card.innerHTML = `
    <h3>${match.label}</h3>
    ${renderKoTeam(match, "A", match.teamA, saved.a)}
    ${renderKoTeam(match, "B", match.teamB, saved.b)}
    ${tied ? renderWinnerPick(match, saved.winner) : ""}
  `;
  return card;
}

function renderKoTeam(match, side, team, value) {
  const isWinner = match.winner && team && match.winner.team === team.team;
  return `
    <div class="ko-team ${team ? "" : "placeholder"} ${isWinner ? "winner" : ""}">
      <span>${team ? teamName(team.team) : "TBD"}</span>
      <span class="ko-score"><input type="number" min="0" inputmode="numeric" aria-label="${team ? team.team : "TBD"} score" data-ko="${match.id}" data-ko-side="${side.toLowerCase()}" value="${value ?? ""}" ${team ? "" : "disabled"}></span>
    </div>
  `;
}

function renderWinnerPick(match, selected) {
  return `
    <div class="winner-pick">
      <select data-ko-winner="${match.id}" aria-label="Select tied match winner">
        <option value="">Pick penalty winner</option>
        <option value="${match.teamA.team}" ${selected === match.teamA.team ? "selected" : ""}>${match.teamA.team}</option>
        <option value="${match.teamB.team}" ${selected === match.teamB.team ? "selected" : ""}>${match.teamB.team}</option>
      </select>
    </div>
  `;
}

function renderSummary() {
  const entered = GROUPS.flatMap(groupData => groupData.matches).filter(match => scoreComplete(getMatchScore(match.id))).length;
  const qualified = new Set();
  GROUPS.forEach(groupData => {
    computed.groups[groupData.letter].slice(0, 2).forEach(team => qualified.add(team.team));
  });
  computed.third.slice(0, 8).forEach(team => qualified.add(team.team));

  const final = computed.bracket.final[0];
  document.getElementById("enteredCount").textContent = `${entered}/72`;
  document.getElementById("qualifiedCount").textContent = qualified.size;
  document.getElementById("championName").textContent = final?.winner?.team || "TBD";
}

document.addEventListener("change", event => {
  const scoreId = event.target.dataset.score;
  const fairPlayTeam = event.target.dataset.fairPlay;
  const koId = event.target.dataset.ko;

  if (scoreId) {
    state.groupScores[scoreId] = state.groupScores[scoreId] || {};
    state.groupScores[scoreId][event.target.dataset.side] = event.target.value;
    saveState();
    render();
  }

  if (fairPlayTeam) {
    state.fairPlay[fairPlayTeam] = event.target.value || 0;
    saveState();
    render();
  }

  if (koId) {
    state.knockout[koId] = state.knockout[koId] || {};
    state.knockout[koId][event.target.dataset.koSide] = event.target.value;
    if (state.knockout[koId].winner) {
      const match = findKnockout(koId);
      const a = parseScore(state.knockout[koId].a);
      const b = parseScore(state.knockout[koId].b);
      if (a !== b) delete state.knockout[koId].winner;
      if (match && match.teamA && match.teamB && ![match.teamA.team, match.teamB.team].includes(state.knockout[koId].winner)) {
        delete state.knockout[koId].winner;
      }
    }
    pruneKnockoutAfter(koId);
    saveState();
    render();
  }
});

document.addEventListener("change", event => {
  const winnerId = event.target.dataset.koWinner;
  if (!winnerId) return;
  state.knockout[winnerId] = state.knockout[winnerId] || {};
  state.knockout[winnerId].winner = event.target.value;
  pruneKnockoutAfter(winnerId);
  saveState();
  render();
});

document.getElementById("resetBtn").addEventListener("click", () => {
  if (!confirm("Reset all scores, fair play entries, and knockout picks?")) return;
  state = defaultState();
  saveState();
  render();
});

document.getElementById("printBtn").addEventListener("click", () => window.print());

function findKnockout(id) {
  return Object.values(computed.bracket).flat().find(match => match.id === id);
}

function pruneKnockoutAfter(id) {
  const [roundKey] = id.split("-");
  const order = ROUNDS.map(round => round.key);
  const index = order.indexOf(roundKey);
  order.slice(index + 1).forEach(key => {
    Object.keys(state.knockout).forEach(matchId => {
      if (matchId.startsWith(`${key}-`)) delete state.knockout[matchId];
    });
  });
}

render();
