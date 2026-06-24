package com.hexaware.cricket.challenge.repository;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.stereotype.Repository;

import com.hexaware.cricket.challenge.entity.Player;

@Repository
public interface PlayerRepository extends JpaRepository<Player, Integer> {
	@Query("select p.teamName from Player p where p.totalMatches =(select max(p2.totalMatches) from Player p2)")
	String getTeamWithHighestMatches();
}
