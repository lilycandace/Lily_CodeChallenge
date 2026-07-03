import PlayerForm from "../components/PlayerForm";

import PlayerService from "./PlayerService";

import { useNavigate } from "react-router-dom";

function AddPlayer() {

    const navigate = useNavigate();

    const savePlayer = (player) => {

        PlayerService.addPlayer(player)

            .then(() => {

                navigate("/");

            });

    }

    return (

        <div className="container mt-4">

            <h2>Add Player</h2>

            <PlayerForm savePlayer={savePlayer} />

        </div>

    )

}

export default AddPlayer;