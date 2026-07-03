import { useEffect, useState } from "react";

import { useNavigate, useParams } from "react-router-dom";

import PlayerService from "./PlayerService";

import PlayerForm from "../components/PlayerForm";

function EditPlayer() {
    const { id } = useParams();
    const [player, setPlayer] = useState();

    const navigate = useNavigate();

    useEffect(() => {

        PlayerService.getPlayer(id)

            .then(res => {

                setPlayer(res.data);

            });

    }, []);

    const updatePlayer = (data) => {

        PlayerService.updatePlayer(id, data)

            .then(() => {

                navigate("/");

            });

    }

    return (

        <div className="container mt-4">

            <h2>Edit Player</h2>

            {

                player &&

                <PlayerForm

                    initialData={player}

                    savePlayer={updatePlayer}

                />

            }

        </div>

    )

}

export default EditPlayer;