package com.kosmos.strategy.world;

import jakarta.persistence.*;
import lombok.Getter;
import lombok.Setter;
import java.util.Objects;

@Entity
@Table(name = "world_tiles", uniqueConstraints = {@UniqueConstraint(columnNames = {"x", "y"})})
@Getter
@Setter
public class WorldTile {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(nullable = false)
    private int x;

    @Column(nullable = false)
    private int y;

    @Column(nullable = false)
    private String type; // e.g., "EMPTY", "PLAYER_BASE", "RESOURCE_NODE"

    // Optional: reference to the owner player for player bases
    private Long ownerPlayerId;

    // Optional: reference to a resource node if type is RESOURCE_NODE
    private Long resourceNodeId;

    @Override
    public boolean equals(Object o) {
        if (this == o) return true;
        if (o == null || getClass() != o.getClass()) return false;
        WorldTile worldTile = (WorldTile) o;
        return Objects.equals(id, worldTile.id);
    }

    @Override
    public int hashCode() {
        return Objects.hash(id);
    }
}
