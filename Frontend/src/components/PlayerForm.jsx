import { useState, useEffect } from "react";

function PlayerForm({ savePlayer, initialData }) {

    const [player, setPlayer] = useState({
        playerId: "",
        playerName: "",
        jerseyNumber: "",
        role: "",
        totalMatches: "",
        teamName: "",
        stateName: "",
        description: ""
    });

    const [errors, setErrors] = useState({});

    useEffect(() => {
        if (initialData) {
            setPlayer(initialData);
        }
    }, [initialData]);

    const validateField = (name, value) => {

        let error = "";

        switch (name) {

            case "playerId":
                if (!value)
                    error = "Player ID is required.";
                else if (value <= 0)
                    error = "Player ID must be greater than 0.";
                break;

            case "playerName":
                if (!value.trim())
                    error = "Player Name is required.";
                else if (!/^[A-Za-z ]+$/.test(value))
                    error = "Only alphabets are allowed.";
                else if (value.length < 3)
                    error = "Minimum 3 characters required.";
                break;

            case "jerseyNumber":
                if (!value)
                    error = "Jersey Number is required.";
                else if (value < 1 || value > 999)
                    error = "Jersey Number must be between 1 and 999.";
                break;

            case "role":
                if (!value)
                    error = "Select a role.";
                break;

            case "totalMatches":
                if (value === "")
                    error = "Total Matches is required.";
                else if (value < 0)
                    error = "Cannot be negative.";
                break;

            case "teamName":
                if (!value.trim())
                    error = "Team Name is required.";
                break;

            case "stateName":
                if (!value.trim())
                    error = "State Name is required.";
                break;

            case "description":
                if (!value.trim())
                    error = "Description is required.";
                else if (value.length < 10)
                    error = "Minimum 10 characters required.";
                break;

            default:
                break;
        }

        setErrors(prev => ({
            ...prev,
            [name]: error
        }));

        return error;
    };

    const handleChange = (e) => {

        const { name, value } = e.target;

        setPlayer({
            ...player,
            [name]: value
        });

        validateField(name, value);
    };

    const submit = (e) => {

        e.preventDefault();

        let newErrors = {};

        Object.keys(player).forEach(key => {
            const error = validateField(key, player[key]);
            if (error) {
                newErrors[key] = error;
            }
        });

        if (Object.keys(newErrors).length > 0) {
            return;
        }

        savePlayer(player);
    };

    return (

        <div className="container">

            <div className="card shadow p-4">

                <h3 className="text-center mb-4">
                    Player Details
                </h3>

                <form onSubmit={submit}>

                    {/* Player ID */}

                    <div className="mb-3">

                        <label className="form-label">
                            Player ID
                        </label>

                        <input
                            type="number"
                            className={`form-control ${errors.playerId ? "is-invalid" : ""}`}
                            name="playerId"
                            placeholder="Enter Player ID"
                            value={player.playerId}
                            onChange={handleChange}
                        />

                        <div className="invalid-feedback">
                            {errors.playerId}
                        </div>

                    </div>

                    {/* Player Name */}

                    <div className="mb-3">

                        <label className="form-label">
                            Player Name
                        </label>

                        <input
                            type="text"
                            className={`form-control ${errors.playerName ? "is-invalid" : ""}`}
                            name="playerName"
                            placeholder="Enter Player Name"
                            value={player.playerName}
                            onChange={handleChange}
                        />

                        <div className="invalid-feedback">
                            {errors.playerName}
                        </div>

                    </div>

                    {/* Jersey Number */}

                    <div className="mb-3">

                        <label className="form-label">
                            Jersey Number
                        </label>

                        <input
                            type="number"
                            className={`form-control ${errors.jerseyNumber ? "is-invalid" : ""}`}
                            name="jerseyNumber"
                            placeholder="Enter Jersey Number"
                            value={player.jerseyNumber}
                            onChange={handleChange}
                        />

                        <div className="invalid-feedback">
                            {errors.jerseyNumber}
                        </div>

                    </div>

                    {/* Role */}

                    <div className="mb-3">

                        <label className="form-label">
                            Role
                        </label>

                        <select
                            className={`form-select ${errors.role ? "is-invalid" : ""}`}
                            name="role"
                            value={player.role}
                            onChange={handleChange}
                        >

                            <option value="">Choose Role</option>
                            <option>Batsman</option>
                            <option>Bowler</option>
                            <option>Keeper</option>
                            <option>All Rounder</option>

                        </select>

                        <div className="invalid-feedback">
                            {errors.role}
                        </div>

                    </div>

                    {/* Total Matches */}

                    <div className="mb-3">

                        <label className="form-label">
                            Total Matches
                        </label>

                        <input
                            type="number"
                            className={`form-control ${errors.totalMatches ? "is-invalid" : ""}`}
                            name="totalMatches"
                            placeholder="Enter Total Matches"
                            value={player.totalMatches}
                            onChange={handleChange}
                        />

                        <div className="invalid-feedback">
                            {errors.totalMatches}
                        </div>

                    </div>

                    {/* Team */}

                    <div className="mb-3">

                        <label className="form-label">
                            Team Name
                        </label>

                        <input
                            type="text"
                            className={`form-control ${errors.teamName ? "is-invalid" : ""}`}
                            name="teamName"
                            placeholder="Enter Team Name"
                            value={player.teamName}
                            onChange={handleChange}
                        />

                        <div className="invalid-feedback">
                            {errors.teamName}
                        </div>

                    </div>

                    {/* Country */}

                    <div className="mb-3">

                        <label className="form-label">
                            State Name
                        </label>

                        <input
                            type="text"
                            className={`form-control ${errors.stateName ? "is-invalid" : ""}`}
                            name="stateName"
                            placeholder="Enter Country / State"
                            value={player.stateName}
                            onChange={handleChange}
                        />

                        <div className="invalid-feedback">
                            {errors.stateName}
                        </div>

                    </div>

                    {/* Description */}

                    <div className="mb-3">

                        <label className="form-label">
                            Description
                        </label>

                        <textarea
                            rows="4"
                            className={`form-control ${errors.description ? "is-invalid" : ""}`}
                            name="description"
                            placeholder="Enter Description"
                            value={player.description}
                            onChange={handleChange}
                        />

                        <div className="invalid-feedback">
                            {errors.description}
                        </div>

                    </div>

                    <button
                        className="btn btn-primary w-100"
                        type="submit"
                    >
                        Save Player
                    </button>

                </form>

            </div>

        </div>
    );
}

export default PlayerForm;