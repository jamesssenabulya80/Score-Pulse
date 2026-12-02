import { useNavigate } from "react-router-dom";

function MatchCard({ match }) {
  const navigate = useNavigate();

  function handleMatchClick() {
    navigate(`/match/${match.fixtureId}`);
  }

  return (
    <div
      className="match-card"
      onClick={handleMatchClick}
      role="button"
      tabIndex={0}
    >
      <div className="match-league">{match.league}</div>

      <div className="match-teams">
        <div className="team">
          <span>{match.homeTeam}</span>
          <strong>{match.homeScore}</strong>
        </div>

        <div className="team">
          <span>{match.awayTeam}</span>
          <strong>{match.awayScore}</strong>
        </div>
      </div>

      <div className={`match-status ${match.status.toLowerCase()}`}>
        {match.status === "LIVE" ? match.minute : match.status}
      </div>
    </div>
  );
}

export default MatchCard;
