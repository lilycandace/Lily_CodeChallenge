package com.hexaware.cricket.challenge.entity;

import org.springframework.http.HttpStatus;

import jakarta.persistence.Entity;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.Positive;
import lombok.AllArgsConstructor;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;

@Entity
@AllArgsConstructor
@NoArgsConstructor
@Setter
@Getter
public class Player {

	@Id
	@GeneratedValue(strategy=GenerationType.IDENTITY)
	private int playerId;
	@NotBlank
	private String pName;
	
	@Positive
	private int jerseyNo;
	private String role;
	@Positive
	private int totalMatches;
	@NotBlank
	private String teamName;
	private String stateName;
	private String description;


}
