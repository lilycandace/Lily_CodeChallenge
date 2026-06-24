package com.hexaware.cricket.challenge.repository;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import com.hexaware.cricket.challenge.entity.Player;

@Repository
public interface PlayerRepository extends JpaRepository<Player, Integer> {

}
