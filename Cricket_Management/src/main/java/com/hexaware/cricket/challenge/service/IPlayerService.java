package com.hexaware.cricket.challenge.service;

import java.util.List;

import com.hexaware.cricket.challenge.dto.PlayerDTO;
import com.hexaware.cricket.challenge.entity.Player;

public interface IPlayerService {
	
	public Player addPlayer(PlayerDTO dto);
	
	public List<Player> getAll();
	
	public PlayerDTO getById(Integer playerId);
	
	public Player updatePlayer(Integer playerId,PlayerDTO dto);
	
	public String deletePlayer(Integer playerId);
	
	public String getTeamWithHighestMatches();

}
