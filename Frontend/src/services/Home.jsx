import { useState } from "react";
import PlayerList from "../components/PlayerList";
import PlayerService from "../services/PlayerService";

function Home() {

    const [team, setTeam] = useState("");

    const showTopTeam = () => {

        PlayerService.getPlayers()
            .then((res) => {

                const players = res.data;

                const topPlayer = players.reduce((max, player) =>
                    player.totalMatches > max.totalMatches ? player : max
                );

                setTeam(topPlayer.teamName);

            });

    };

    return (

        <div className="container mt-4">

            <h2>Cricket Team Management</h2>
            <h3>List of Players</h3>
            <PlayerList />

            

            <button
                className="btn btn-primary mb-3"
                onClick={showTopTeam}
            >
                Team with Highest Matches
            </button>

            {team && (
                <div className="alert alert-success">
                    <strong>Team:</strong> {team}
                </div>
            )}

            

        </div>

    );
}

export default Home;