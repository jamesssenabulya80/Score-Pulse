import { useState } from "react";
import { useNavigate, useParams } from "react-router-dom";

function MatchDetails() {
  const { fixtureId } = useParams();
  const navigate = useNavigate();

  const [activeTab, setActiveTab] = useState("Overview");

  // Illustrative data for designing the Match Centre.
  // We will replace this with API-Football data later.
  const demoMatch = {
    league: "Premier League · Round 32",
    date: "April 12, 2025",
    time: "07:30 PM",
    stadium: "Stamford Bridge, London",
    referee: "Chris Kavanagh",
    homeTeam: "Chelsea",
    awayTeam: "Man City",
    homeScore: 0,
    awayScore: 3,
    status: "Full Time",
  };

  const tabs = ["Overview", "Lineup", "Table", "Stats", "Head-to-Head"];

  const homePlayers = [
    { name: "Sanchez", number: 1, x: 50, y: 8 },
    { name: "Cucurella", number: 3, x: 12, y: 27 },
    { name: "Hato", number: 4, x: 37, y: 27 },
    { name: "Fofana", number: 5, x: 63, y: 27 },
    { name: "Gusto", number: 2, x: 88, y: 27 },
    { name: "Caicedo", number: 25, x: 30, y: 48 },
    { name: "Santos", number: 8, x: 70, y: 48 },
    { name: "Neto", number: 7, x: 12, y: 67 },
    { name: "Palmer", number: 10, x: 50, y: 67 },
    { name: "Estevao", number: 11, x: 88, y: 67 },
    { name: "Joao Pedro", number: 9, x: 50, y: 88 },
  ];

  const awayPlayers = [
    { name: "Haaland", number: 9, x: 50, y: 8 },
    { name: "Semenyo", number: 42, x: 15, y: 28 },
    { name: "Doku", number: 11, x: 50, y: 28 },
    { name: "Cherki", number: 10, x: 85, y: 28 },
    { name: "Rodri", number: 16, x: 35, y: 48 },
    { name: "Bernardo", number: 20, x: 65, y: 48 },
    { name: "Ait-Nouri", number: 21, x: 12, y: 68 },
    { name: "Gvardiol", number: 24, x: 37, y: 68 },
    { name: "Dias", number: 3, x: 63, y: 68 },
    { name: "Lewis", number: 82, x: 88, y: 68 },
    { name: "Ederson", number: 31, x: 50, y: 88 },
  ];

  function renderPitch(players, teamName, formation) {
    return (
      <div className="formation-section">
        <div className="formation-team-label">
          <div className="mini-crest">{teamName.slice(0, 1)}</div>
          <div>
            <strong>{teamName}</strong>
            <span>{formation}</span>
          </div>
        </div>

        <div className="football-pitch">
          <div className="pitch-halfway" />
          <div className="pitch-center-circle" />
          <div className="pitch-center-dot" />
          <div className="pitch-box pitch-box-top" />
          <div className="pitch-box pitch-box-bottom" />
          <div className="pitch-small-box pitch-small-box-top" />
          <div className="pitch-small-box pitch-small-box-bottom" />

          {players.map((player) => (
            <div
              className="pitch-player"
              key={player.number}
              style={{
                left: `${player.x}%`,
                top: `${player.y}%`,
              }}
            >
              <div className="player-marker">{player.number}</div>

              <span className="pitch-player-name">{player.name}</span>
            </div>
          ))}
        </div>
      </div>
    );
  }

  return (
    <div className="match-details-page">
      {/* Top match header */}
      <header className="match-centre-header">
        <div className="match-centre-topbar">
          <button className="back-to-fixtures" onClick={() => navigate("/")}>
            ← Back to fixtures
          </button>

          <div className="competition-title">
            <span className="competition-icon">⚽</span>
            <span>{demoMatch.league}</span>
          </div>

          <button className="follow-match-btn">Follow</button>
        </div>

        <div className="match-meta">
          <span>
            ◷ {demoMatch.date} · {demoMatch.time}
          </span>
          <span>⌖ {demoMatch.stadium}</span>
          <span>♙ {demoMatch.referee}</span>
        </div>

        {/* Scoreboard */}
        <div className="scoreboard">
          <div className="scoreboard-team home">
            <div className="team-crest chelsea-crest">C</div>
            <span>{demoMatch.homeTeam}</span>
          </div>

          <div className="scoreboard-result">
            <div className="score">
              {demoMatch.homeScore}
              <span>–</span>
              {demoMatch.awayScore}
            </div>

            <span className="match-status-label">{demoMatch.status}</span>

            <div className="goal-summary">⚽ Goal events will appear here</div>
          </div>

          <div className="scoreboard-team away">
            <span>{demoMatch.awayTeam}</span>
            <div className="team-crest city-crest">M</div>
          </div>
        </div>
      </header>

      {/* Navigation */}
      <nav className="match-centre-tabs">
        {tabs.map((tab) => (
          <button
            key={tab}
            className={activeTab === tab ? "active" : ""}
            onClick={() => setActiveTab(tab)}
          >
            {tab}
          </button>
        ))}
      </nav>

      {/* Main content */}
      <main className="match-centre-content">
        {activeTab === "Overview" && (
          <div className="overview-grid">
            {/* Left column */}
            <div className="overview-left">
              <section className="dashboard-panel momentum-panel">
                <div className="panel-heading">
                  <h3>Match Momentum</h3>
                  <span className="info-icon">i</span>
                </div>

                <div className="momentum-placeholder">
                  <div className="momentum-line">
                    <span>CHE</span>
                    <span>Man City</span>
                  </div>

                  <div className="momentum-bars">
                    {Array.from({ length: 30 }, (_, i) => (
                      <div
                        key={i}
                        className={`momentum-bar ${
                          i % 3 === 0 ? "city" : "chelsea"
                        }`}
                        style={{
                          height: `${25 + ((i * 37) % 75)}%`,
                        }}
                      />
                    ))}
                  </div>

                  <div className="momentum-footer">
                    <span>0'</span>
                    <span>HT</span>
                    <span>90'</span>
                  </div>
                </div>

                <div className="momentum-legend">
                  <span>
                    <i className="legend-dot chelsea-dot" />
                    Chelsea
                  </span>

                  <span>
                    <i className="legend-dot city-dot" />
                    Man City
                  </span>
                </div>
              </section>

              <section className="dashboard-panel stats-panel">
                <div className="panel-heading">
                  <h3>Top Stats</h3>
                  <span className="info-icon">i</span>
                </div>

                <div className="stat-row possession-row">
                  <span>37%</span>

                  <div className="possession-bar">
                    <div className="possession-home" />
                    <div className="possession-away" />
                  </div>

                  <span>63%</span>
                </div>

                <div className="stat-label">Ball Possession</div>

                {[
                  ["Expected goals (xG)", "1.14", "2.29"],
                  ["Total shots", "12", "18"],
                  ["Shots on target", "4", "8"],
                  ["Corners", "5", "7"],
                  ["Fouls", "15", "12"],
                ].map(([label, home, away]) => (
                  <div className="stat-row" key={label}>
                    <span className="stat-value home-value">{home}</span>

                    <span className="stat-name">{label}</span>

                    <span className="stat-value away-value">{away}</span>
                  </div>
                ))}
              </section>

              <section className="dashboard-panel events-panel">
                <div className="panel-heading">
                  <h3>Match Events</h3>
                </div>

                <div className="event-placeholder">
                  <div className="event-item">
                    <span className="event-minute">51'</span>
                    <span className="event-icon">⚽</span>
                    <div>
                      <strong>Goal event</strong>
                      <span>Player name · Team</span>
                    </div>
                  </div>

                  <div className="event-item">
                    <span className="event-minute">57'</span>
                    <span className="event-icon">🟨</span>
                    <div>
                      <strong>Yellow card</strong>
                      <span>Player name · Team</span>
                    </div>
                  </div>

                  <div className="event-item">
                    <span className="event-minute">68'</span>
                    <span className="event-icon">⚽</span>
                    <div>
                      <strong>Goal event</strong>
                      <span>Player name · Team</span>
                    </div>
                  </div>
                </div>
              </section>
            </div>

            {/* Right column */}
            <aside className="overview-right">
              <section className="dashboard-panel lineup-panel">
                <div className="panel-heading">
                  <h3>Line Up</h3>

                  <div className="team-rating">
                    <span className="home-rating">6.1</span>
                    <span className="away-rating">7.0</span>
                  </div>
                </div>

                <div className="lineup-options">
                  <button>Transfer value</button>
                  <button>Age</button>
                  <button>Country</button>
                  <button>Fantasy</button>
                </div>

                {renderPitch(homePlayers, demoMatch.homeTeam, "4-2-3-1")}

                {renderPitch(awayPlayers, demoMatch.awayTeam, "4-2-3-1")}
              </section>
            </aside>
          </div>
        )}

        {activeTab === "Lineup" && (
          <div className="tab-placeholder">
            <h2>Lineups</h2>
            <p>
              Detailed starting XI, substitutions and formations will be
              displayed here.
            </p>
          </div>
        )}

        {activeTab === "Table" && (
          <div className="tab-placeholder">
            <h2>League Table</h2>
            <p>The competition standings will be displayed here.</p>
          </div>
        )}

        {activeTab === "Stats" && (
          <div className="tab-placeholder">
            <h2>Match Statistics</h2>
            <p>Detailed match statistics will be displayed here.</p>
          </div>
        )}

        {activeTab === "Head-to-Head" && (
          <div className="tab-placeholder">
            <h2>Head-to-Head</h2>
            <p>Previous meetings between these teams will be displayed here.</p>
          </div>
        )}
      </main>

      <div className="match-details-debug">Fixture ID: {fixtureId}</div>
    </div>
  );
}

export default MatchDetails;
