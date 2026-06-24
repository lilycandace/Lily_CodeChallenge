package com.hexaware.cricket.challenge.service;

import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import com.hexaware.cricket.challenge.dto.PlayerDTO;
import com.hexaware.cricket.challenge.entity.Player;
import com.hexaware.cricket.challenge.exception.PlayerNotFoundException;
import com.hexaware.cricket.challenge.repository.PlayerRepository;

@Service
public class PlayerServiceImpl implements IPlayerService{
	
	@Autowired
	PlayerRepository repo;

	@Override
	public Player addPlayer(PlayerDTO dto) {
		// TODO Auto-generated method stub
		Player player=new Player();
		player.setPName(dto.getPName());
		player.setJerseyNo(dto.getJerseyNo());
		player.setRole(dto.getRole());
		player.setTotalMatches(dto.getTotalMatches());
		player.setTeamName(dto.getTeamName());
		player.setStateName(dto.getStateName());
		player.setDescription(dto.getDescription());
	
		
		return repo.save(player);
	}

	@Override
	public List<Player> getAll() {
		// TODO Auto-generated method stub
		
		return repo.findAll();
	}

	@Override
	public PlayerDTO getById(Integer playerId) {
		// TODO Auto-generated method stub
		Player player=repo.findById(playerId).orElseThrow(()->new PlayerNotFoundException("Player Not Found with ID:"+playerId));
		PlayerDTO dto=new PlayerDTO();
		dto.setPName(player.getPName());
		dto.setJerseyNo(player.getJerseyNo());
		dto.setRole(player.getRole());
		dto.setTotalMatches(player.getTotalMatches());
		dto.setTeamName(player.getTeamName());
		dto.setStateName(player.getStateName());
		dto.setDescription(player.getDescription());
	    return dto;
	}

	@Override
	public Player updatePlayer(Integer playerId, PlayerDTO dto) {
		// TODO Auto-generated method stub
		Player player=repo.findById(playerId).orElseThrow(()->new PlayerNotFoundException("Player Not Found with Id:"+playerId));
		player.setPName(dto.getPName());
		player.setJerseyNo(dto.getJerseyNo());
		player.setRole(dto.getRole());
		player.setTotalMatches(dto.getTotalMatches());
		player.setTeamName(dto.getTeamName());
		player.setStateName(dto.getStateName());
		player.setDescription(dto.getDescription());
		
		return repo.save(player);
	}

	@Override
	public String deletePlayer(Integer playerId) {
		// TODO Auto-generated method stub
		Player player=repo.findById(playerId).orElseThrow(()->new PlayerNotFoundException("Player Not Found with Id:"+playerId));
		repo.delete(player);
		return "Player deleted successfully";
	}
	public String getTeamWithHighestMatches() {
	    return repo.getTeamWithHighestMatches();
	}

}
