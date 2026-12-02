package com.jobconnect.repository;

import com.jobconnect.model.Job;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface JobRepository extends JpaRepository<Job, Long> {

    List<Job> findByEmployerId(Long employerId);

    List<Job> findByExperience(String experience);

    List<Job> findBySource(String source);

    List<Job> findByCategory(String category);

    /**
     * Hibernate JPQL multi-filter search across title, company, skills, location, experience, type, and portal source.
     */
    @Query("SELECT j FROM Job j WHERE " +
           "(:keyword IS NULL OR :keyword = '' OR LOWER(j.title) LIKE LOWER(CONCAT('%', :keyword, '%')) " +
           "   OR LOWER(j.company) LIKE LOWER(CONCAT('%', :keyword, '%')) " +
           "   OR LOWER(j.skills) LIKE LOWER(CONCAT('%', :keyword, '%'))) " +
           "AND (:location IS NULL OR :location = '' OR LOWER(j.location) LIKE LOWER(CONCAT('%', :location, '%'))) " +
           "AND (:experience IS NULL OR :experience = '' OR j.experience = :experience) " +
           "AND (:type IS NULL OR :type = '' OR j.type = :type) " +
           "AND (:source IS NULL OR :source = '' OR j.source = :source) " +
           "ORDER BY j.id DESC")
    List<Job> searchJobs(
        @Param("keyword") String keyword,
        @Param("location") String location,
        @Param("experience") String experience,
        @Param("type") String type,
        @Param("source") String source
    );

    /**
     * Native SQL query: Group job counts by experience tier.
     */
    @Query(value = "SELECT COALESCE(experience, 'Unspecified') AS label, COUNT(*) AS total FROM jobs GROUP BY experience ORDER BY total DESC", nativeQuery = true)
    List<Object[]> countJobsByExperienceNative();

    /**
     * Native SQL query: Group job counts by external portal source.
     */
    @Query(value = "SELECT COALESCE(source, 'Company Careers') AS label, COUNT(*) AS total FROM jobs GROUP BY source ORDER BY total DESC", nativeQuery = true)
    List<Object[]> countJobsBySourceNative();

    /**
     * Native SQL query: Group job counts by employment type.
     */
    @Query(value = "SELECT COALESCE(type, 'Full-time') AS label, COUNT(*) AS total FROM jobs GROUP BY type ORDER BY total DESC", nativeQuery = true)
    List<Object[]> countJobsByTypeNative();

    /**
     * Native SQL query: Group job counts by industry category.
     */
    @Query(value = "SELECT COALESCE(category, 'tech') AS label, COUNT(*) AS total FROM jobs GROUP BY category ORDER BY total DESC", nativeQuery = true)
    List<Object[]> countJobsByCategoryNative();
}
