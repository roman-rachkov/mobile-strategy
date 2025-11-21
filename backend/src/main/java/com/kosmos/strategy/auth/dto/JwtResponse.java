package com.kosmos.strategy.auth.dto;

import lombok.Getter;

@Getter
public class JwtResponse {
    private String token;
    private String type = "Bearer";

    public JwtResponse(String accessToken) {
        this.token = accessToken;
    }
}
