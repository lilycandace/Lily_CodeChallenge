package com.hexaware.cricket.challenge.dto;

import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.Positive;
import lombok.AllArgsConstructor;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;


@NoArgsConstructor
@AllArgsConstructor
@Setter
@Getter
public class PlayerDTO {
	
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
