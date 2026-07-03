import {useEffect,useState} from "react";

import PlayerService from "../services/PlayerService";

import {useNavigate} from "react-router-dom";

function PlayerList(){

const [players,setPlayers]=useState([]);

const navigate=useNavigate();

const loadPlayers=()=>{PlayerService.getPlayers().then(res=>{setPlayers(res.data);});}

useEffect(()=>{loadPlayers();},[]);

const deletePlayer=(id)=>{PlayerService.deletePlayer(id).then(()=>{loadPlayers();});}

return(

<table className="table table-bordered table-hover mt-4">

<thead className="table-dark">

<tr>

<th>ID</th>

<th>Name</th>

<th>Jersey</th>

<th>Role</th>

<th>Total Matches</th>

<th>Team</th>

<th>State Name</th>

<th>Description</th>

<th>Action</th>

</tr>

</thead>

<tbody>
  {players.map((player) => (
    <tr key={player.id}>
      <td>{player.playerId}</td>
      <td>{player.playerName}</td>
      <td>{player.jerseyNumber}</td>
      <td>{player.role}</td>
      <td>{player.totalMatches}</td>
      <td>{player.teamName}</td>
      <td>{player.stateName}</td>
      <td>{player.description}</td>

      <td>
        <button
          className="btn btn-warning"
          onClick={() => navigate(`/edit/${player.id}`)}
        >
          Edit
        </button>

        <button
          className="btn btn-danger"
          onClick={() => deletePlayer(player.id)}
        >
          Delete
        </button>
      </td>
    </tr>
  ))}
</tbody>

</table>

)

}

export default PlayerList;