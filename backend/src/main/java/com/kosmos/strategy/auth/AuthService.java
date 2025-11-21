package com.kosmos.strategy.auth;

import com.kosmos.strategy.auth.dto.LoginRequest;
import com.kosmos.strategy.auth.dto.RegisterRequest;
import com.kosmos.strategy.player.Player;
import com.kosmos.strategy.player.PlayerRepository;
import com.kosmos.strategy.security.JwtUtils;
import com.kosmos.strategy.world.WorldTile;
import com.kosmos.strategy.world.WorldTileRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.security.authentication.AuthenticationManager;
import org.springframework.security.authentication.UsernamePasswordAuthenticationToken;
import org.springframework.security.core.Authentication;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;

import java.util.Random;

@Service
public class AuthService {

    private static final int MAP_SIZE = 1000; // Assuming 1000x1000 map

    @Autowired
    private AuthenticationManager authenticationManager;

    @Autowired
    private PlayerRepository playerRepository;

    @Autowired
    private PasswordEncoder passwordEncoder;

    @Autowired
    private JwtUtils jwtUtils;

    @Autowired
    private WorldTileRepository worldTileRepository;

    private Random random = new Random();

    public String login(LoginRequest loginRequest) {
        Authentication authentication = authenticationManager.authenticate(
                new UsernamePasswordAuthenticationToken(loginRequest.getUsername(), loginRequest.getPassword()));

        SecurityContextHolder.getContext().setAuthentication(authentication);
        return jwtUtils.generateJwtToken(authentication);
    }

    public void register(RegisterRequest registerRequest) {
        if (playerRepository.existsByUsername(registerRequest.getUsername())) {
            throw new RuntimeException("Error: Username is already taken!");
        }

        if (playerRepository.existsByEmail(registerRequest.getEmail())) {
            throw new RuntimeException("Error: Email is already in use!");
        }

        Player player = new Player();
        player.setUsername(registerRequest.getUsername());
        player.setEmail(registerRequest.getEmail());
        player.setPassword(passwordEncoder.encode(registerRequest.getPassword()));

        Player savedPlayer = playerRepository.save(player); // Save to get the generated ID

        // Create initial player base tile
        WorldTile baseTile = findOrCreatePlayerBase(savedPlayer.getId());
        worldTileRepository.save(baseTile);
    }

    private WorldTile findOrCreatePlayerBase(Long playerId) {
        WorldTile baseTile = new WorldTile();
        baseTile.setOwnerPlayerId(playerId);
        baseTile.setType("PLAYER_BASE");

        boolean tileFound = false;
        while (!tileFound) {
            int x = random.nextInt(MAP_SIZE);
            int y = random.nextInt(MAP_SIZE);

            if (!worldTileRepository.existsByXAndY(x, y)) {
                baseTile.setX(x);
                baseTile.setY(y);
                tileFound = true;
            }
        }
        return baseTile;
    }
}
