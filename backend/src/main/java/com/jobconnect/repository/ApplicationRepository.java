package com.jobconnect.repository;

import com.jobconnect.model.Application;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface ApplicationRepository extends JpaRepository<Application, Long> {
    List<Application> findByCandidateId(Long candidateId);

    @Query("SELECT a FROM Application a WHERE a.job.employer.id = :employerId")
    List<Application> findByEmployerId(@Param("employerId") Long employerId);

    boolean existsByJobIdAndCandidateId(Long jobId, Long candidateId);

    @Query(value = "SELECT status AS label, COUNT(*) AS total FROM applications GROUP BY status ORDER BY total DESC", nativeQuery = true)
    List<Object[]> countApplicationsByStatusNative();

    void deleteByJobId(Long jobId);
}
