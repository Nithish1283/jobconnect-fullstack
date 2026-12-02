package com.jobconnect.repository;

import com.jobconnect.model.User;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.stereotype.Repository;

import java.util.List;
import java.util.Optional;

@Repository
public interface UserRepository extends JpaRepository<User, Long> {
    Optional<User> findByEmail(String email);

    @Query(value = "SELECT role AS label, COUNT(*) AS total FROM users GROUP BY role", nativeQuery = true)
    List<Object[]> countUsersByRoleNative();
}
