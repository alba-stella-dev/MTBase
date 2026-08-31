package org.nakamura.MTBase.Repository;

import org.nakamura.MTBase.Enums.Roles;
import org.nakamura.MTBase.Enums.Status;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Modifying;
import org.springframework.data.jpa.repository.Query;
import org.springframework.stereotype.Repository;
import java.util.List;
import java.util.Optional;
import org.nakamura.MTBase.Entities.UserEntity;

@Repository
public interface MainRepository extends JpaRepository<UserEntity, Long> {
    Optional<UserEntity> findById(Long id);
    Optional<UserEntity> findByEmail(String email);
    List<UserEntity> findAllByRole(Roles role);
    List<UserEntity> findAllByStatus(Status status);
    boolean existsByEmail(String email);

    @Query(value = "DELETE FROM users WHERE created_at < NOW() - INTERVAL '15 minutes' AND verification_status = 'INACTIVE'",
            nativeQuery = true)
    @Modifying
    void deleteAllUsersWithStatusInactiveAndCreatedAtMoreThan15MinutesAgo ();
}