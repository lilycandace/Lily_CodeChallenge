package com.hexaware.cricket.challenge.service;

import static org.junit.jupiter.api.Assertions.assertNotNull;
import static org.junit.jupiter.api.Assertions.assertThrows;
import static org.junit.jupiter.api.Assertions.fail;

import org.junit.jupiter.api.Disabled;
import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.context.SpringBootTest;

import com.hexaware.cricket.challenge.dto.PlayerDTO;
import com.hexaware.cricket.challenge.entity.Player;
import com.hexaware.cricket.challenge.exception.PlayerNotFoundException;

@SpringBootTest
class PlayerServiceImplTest {
	
	@Autowired
	private IPlayerService service;

	@Test
	@Disabled
	void testAddPlayer() {
		PlayerDTO dto=new PlayerDTO();
		dto.setPlayerId(4);
		dto.setPName("tom");
		dto.setJerseyNo(99);
		dto.setRole("wicket-keeper");
		dto.setTotalMatches(20);
		dto.setTeamName("csk");
		dto.setStateName("TamilNadu");
		dto.setDescription("testing with junit");
		Player player=service.addPlayer(dto);
		assertNotNull(player);
		
		
	}

	@Test
	void testGetAll() {
		assertNotNull(service.getAll());
	}

	@Test
	void testGetById() {
		assertNotNull(service.getById(1));
	}

	@Test
	@Disabled
	void testUpdatePlayer() {
		Integer playerId=1;
		
		PlayerDTO dto=new PlayerDTO();
		
		dto.setPName("dhoni");
		dto.setJerseyNo(24);
		dto.setRole("wicket-keeper");
		dto.setTotalMatches(50);
		dto.setTeamName("csk");
		dto.setStateName("TamilNadu");
		dto.setDescription("testing with junit");
	}

	@Test
	void testDeletePlayer() {
		service.deletePlayer(2);
		assertThrows(PlayerNotFoundException.class, ()->{  service.getById(2); });

	}

}
