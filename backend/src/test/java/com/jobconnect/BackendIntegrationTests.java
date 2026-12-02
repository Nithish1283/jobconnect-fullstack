package com.jobconnect;

import com.jobconnect.controller.SystemToolsController;
import com.jobconnect.repository.ApplicationRepository;
import com.jobconnect.repository.JobRepository;
import com.jobconnect.repository.SavedJobRepository;
import com.jobconnect.repository.UserRepository;
import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.context.SpringBootTest;
import org.springframework.http.ResponseEntity;
import org.springframework.test.context.ActiveProfiles;

import java.util.List;
import java.util.Map;

import static org.junit.jupiter.api.Assertions.*;

@SpringBootTest
@ActiveProfiles("h2")
class BackendIntegrationTests {

    @Autowired
    private JobRepository jobRepository;

    @Autowired
    private UserRepository userRepository;

    @Autowired
    private ApplicationRepository applicationRepository;

    @Autowired
    private SavedJobRepository savedJobRepository;

    @Autowired
    private SystemToolsController systemToolsController;

    @Test
    void contextLoadsAndSeedsRelationalData() {
        assertEquals(28, jobRepository.count(), "DataInitializer should seed 28 jobs across 4 experience tiers");
        assertEquals(6, userRepository.count(), "DataInitializer should seed 5 employers + 1 candidate");
        assertEquals(2, applicationRepository.count(), "DataInitializer should seed 2 sample applications");
        assertEquals(2, savedJobRepository.count(), "DataInitializer should seed 2 saved jobs");
    }

    @Test
    void hibernateJpqlSearchFiltersCorrectly() {
        var entryJobs = jobRepository.searchJobs(null, null, "Entry Level", null, null);
        assertEquals(7, entryJobs.size(), "Entry Level tier should return 7 jobs");

        var naukriJobs = jobRepository.searchJobs(null, null, null, null, "Naukri");
        assertTrue(naukriJobs.size() >= 5, "Naukri portal filter should match seeded Naukri jobs");
    }

    @Test
    void systemToolsStatusSchemaAnalyticsAndSqlWorkbenchWork() {
        ResponseEntity<Map<String, Object>> statusRes = systemToolsController.getSystemStatus();
        assertEquals(200, statusRes.getStatusCode().value());
        assertNotNull(statusRes.getBody());
        assertEquals("UP", statusRes.getBody().get("status"));

        ResponseEntity<Map<String, Object>> schemaRes = systemToolsController.getSchemaMetadata();
        assertEquals(200, schemaRes.getStatusCode().value());
        assertEquals(4, schemaRes.getBody().get("entityCount"));

        ResponseEntity<Map<String, Object>> analyticsRes = systemToolsController.getNativeSqlAnalytics();
        assertEquals(200, analyticsRes.getStatusCode().value());
        assertFalse(((List<?>) analyticsRes.getBody().get("jobsByExperience")).isEmpty());

        // Safe SELECT query succeeds
        ResponseEntity<?> sqlOk = systemToolsController.executeReadOnlySql(
                Map.of("sql", "SELECT experience, COUNT(*) AS total FROM jobs GROUP BY experience"));
        assertEquals(200, sqlOk.getStatusCode().value());
        @SuppressWarnings("unchecked")
        Map<String, Object> okBody = (Map<String, Object>) sqlOk.getBody();
        assertEquals(true, okBody.get("success"));
        assertEquals(4, okBody.get("rowCount"));

        // Destructive query is blocked
        ResponseEntity<?> sqlBlocked = systemToolsController.executeReadOnlySql(
                Map.of("sql", "DELETE FROM jobs"));
        assertEquals(403, sqlBlocked.getStatusCode().value());
    }
}
