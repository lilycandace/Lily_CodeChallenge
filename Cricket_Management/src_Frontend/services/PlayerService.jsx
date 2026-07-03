import axios from "axios";

const URL = "http://localhost:3000/players";

class PlayerService {

    getPlayers() {
        return axios.get(URL);
    }

    getPlayer(id) {
        return axios.get(`${URL}/${id}`);
    }

    addPlayer(player) {
        return axios.post(URL, player);
    }

    updatePlayer(id, player) {
        return axios.put(`${URL}/${id}`, player);
    }

    deletePlayer(id) {
        return axios.delete(`${URL}/${id}`);
    }
}

export default new PlayerService();