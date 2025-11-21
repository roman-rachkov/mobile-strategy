package com.kosmos.strategy.world;

import org.springframework.data.jpa.repository.JpaRepository;
import java.util.Optional;

public interface WorldTileRepository extends JpaRepository<WorldTile, Long> {
    Optional<WorldTile> findByXAndY(int x, int y);
    boolean existsByXAndY(int x, int y);
}
