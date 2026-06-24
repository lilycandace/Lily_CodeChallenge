package com.hexaware.cricket.challenge.controller;

import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import com.hexaware.cricket.challenge.dto.PlayerDTO;
import com.hexaware.cricket.challenge.entity.Player;
import com.hexaware.cricket.challenge.service.IPlayerService;

import jakarta.validation.Valid;

@RestController
@RequestMapping("/api/players")
public class PlayerController {
	
	@Autowired
	IPlayerService service;
	
	@PostMapping
	public Player RegisterPlayer(@Valid @RequestBody PlayerDTO dto) {
		return service.addPlayer(dto);
		
	}
	
	@GetMapping
	public List<Player> getAllPlayers(){
		return service.getAll();
	}
	@GetMapping("/{playerId}")
	public PlayerDTO getPlayerById(@PathVariable Integer playerId) {
		return service.getById(playerId);
	}
	
	@PutMapping("/{playerId}")
	public Player updatePlayer(@PathVariable Integer playerId,@RequestBody PlayerDTO dto) {
		return service.updatePlayer(playerId, dto);
	}
	@DeleteMapping("/{playerId}")
	public String deletePlayer(@PathVariable Integer playerId) {
		return service.deletePlayer(playerId);
	}
	@GetMapping("/team/highest-matches")
	public String getTeamWithHighestMatches() {
	    return service.getTeamWithHighestMatches();
	}
	

}
