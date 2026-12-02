package com.jobconnect.controller;

import com.jobconnect.repository.ApplicationRepository;
import com.jobconnect.repository.JobRepository;
import com.jobconnect.repository.SavedJobRepository;
import com.jobconnect.repository.UserRepository;
import com.zaxxer.hikari.HikariDataSource;
import com.zaxxer.hikari.HikariPoolMXBean;
import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.tags.Tag;
import jakarta.persistence.EntityManager;
import jakarta.persistence.EntityManagerFactory;
import jakarta.persistence.PersistenceContext;
import jakarta.persistence.metamodel.Attribute;
import jakarta.persistence.metamodel.EntityType;
import org.hibernate.SessionFactory;
import org.hibernate.stat.Statistics;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.jdbc.core.JdbcTemplate;
import org.springframework.web.bind.annotation.*;

import javax.sql.DataSource;
import java.sql.Connection;
import java.sql.DatabaseMetaData;
import java.util.*;
import java.util.regex.Pattern;

@RestController
@RequestMapping("/api/system")
@Tag(name = "Full Stack Diagnostics & SQL/Hibernate Tools", description = "Live MySQL, Hibernate ORM, HikariCP pool, JPA Schema, and safe read-only SQL Workbench endpoints")
public class SystemToolsController {

    private static final Pattern READ_ONLY_SQL_START = Pattern.compile("^\\s*(SELECT|SHOW|DESCRIBE|DESC|EXPLAIN)\\b", Pattern.CASE_INSENSITIVE);
    private static final Pattern FORBIDDEN_SQL_KEYWORDS = Pattern.compile("\\b(INSERT|UPDATE|DELETE|DROP|ALTER|TRUNCATE|CREATE|REPLACE|GRANT|REVOKE|CALL|EXEC|INTO\\s+OUTFILE|LOAD_FILE)\\b", Pattern.CASE_INSENSITIVE);

    @Autowired
    private DataSource dataSource;

    @Autowired
    private JdbcTemplate jdbcTemplate;

    @Autowired
    private EntityManagerFactory entityManagerFactory;

    @PersistenceContext
    private EntityManager entityManager;

    @Autowired
    private JobRepository jobRepository;

    @Autowired
    private UserRepository userRepository;

    @Autowired
    private ApplicationRepository applicationRepository;

    @Autowired
    private SavedJobRepository savedJobRepository;

    @GetMapping("/status")
    @Operation(summary = "Live MySQL, Hibernate ORM, HikariCP & JVM diagnostics")
    public ResponseEntity<Map<String, Object>> getSystemStatus() {
        Map<String, Object> result = new LinkedHashMap<>();
        result.put("status", "UP");
        result.put("timestamp", new Date().toString());

        // 1. JDBC / MySQL Metadata
        Map<String, Object> dbInfo = new LinkedHashMap<>();
        try (Connection conn = dataSource.getConnection()) {
            DatabaseMetaData meta = conn.getMetaData();
            dbInfo.put("connected", true);
            dbInfo.put("databaseProduct", meta.getDatabaseProductName());
            dbInfo.put("databaseVersion", meta.getDatabaseProductVersion());
            dbInfo.put("driverName", meta.getDriverName());
            dbInfo.put("driverVersion", meta.getDriverVersion());
            dbInfo.put("catalog", conn.getCatalog());
            dbInfo.put("jdbcUrl", sanitizeJdbcUrl(meta.getURL()));
        } catch (Exception e) {
            dbInfo.put("connected", false);
            dbInfo.put("error", e.getMessage());
        }
        result.put("database", dbInfo);

        // 2. HikariCP Connection Pool Metrics
        Map<String, Object> poolInfo = new LinkedHashMap<>();
        if (dataSource instanceof HikariDataSource hikari) {
            poolInfo.put("poolName", hikari.getPoolName());
            poolInfo.put("maxPoolSize", hikari.getMaximumPoolSize());
            poolInfo.put("minimumIdle", hikari.getMinimumIdle());
            HikariPoolMXBean mxBean = hikari.getHikariPoolMXBean();
            if (mxBean != null) {
                poolInfo.put("activeConnections", mxBean.getActiveConnections());
                poolInfo.put("idleConnections", mxBean.getIdleConnections());
                poolInfo.put("totalConnections", mxBean.getTotalConnections());
                poolInfo.put("threadsAwaitingConnection", mxBean.getThreadsAwaitingConnection());
            }
        }
        result.put("connectionPool", poolInfo);

        // 3. Hibernate ORM Statistics
        Map<String, Object> hibernateInfo = new LinkedHashMap<>();
        try {
            hibernateInfo.put("hibernateVersion", org.hibernate.Version.getVersionString());
            SessionFactory sf = entityManagerFactory.unwrap(SessionFactory.class);
            Statistics stats = sf.getStatistics();
            hibernateInfo.put("statisticsEnabled", stats.isStatisticsEnabled());
            hibernateInfo.put("queryExecutionCount", stats.getQueryExecutionCount());
            hibernateInfo.put("entityLoadCount", stats.getEntityLoadCount());
            hibernateInfo.put("entityInsertCount", stats.getEntityInsertCount());
            hibernateInfo.put("entityDeleteCount", stats.getEntityDeleteCount());
            hibernateInfo.put("prepareStatementCount", stats.getPrepareStatementCount());
            hibernateInfo.put("sessionOpenCount", stats.getSessionOpenCount());
        } catch (Exception e) {
            hibernateInfo.put("error", e.getMessage());
        }
        result.put("hibernate", hibernateInfo);

        // 4. Entity Table Row Counts
        Map<String, Long> tableCounts = new LinkedHashMap<>();
        tableCounts.put("users", userRepository.count());
        tableCounts.put("jobs", jobRepository.count());
        tableCounts.put("applications", applicationRepository.count());
        tableCounts.put("saved_jobs", savedJobRepository.count());
        result.put("tableCounts", tableCounts);

        // 5. Runtime / Stack Info
        Runtime runtime = Runtime.getRuntime();
        Map<String, Object> runtimeInfo = new LinkedHashMap<>();
        runtimeInfo.put("javaVersion", System.getProperty("java.version"));
        runtimeInfo.put("usedMemoryMB", (runtime.totalMemory() - runtime.freeMemory()) / (1024 * 1024));
        runtimeInfo.put("totalMemoryMB", runtime.totalMemory() / (1024 * 1024));
        runtimeInfo.put("availableProcessors", runtime.availableProcessors());
        result.put("runtime", runtimeInfo);

        return ResponseEntity.ok(result);
    }

    @GetMapping("/schema")
    @Operation(summary = "Inspect live Hibernate JPA Entities and MySQL table schemas")
    public ResponseEntity<Map<String, Object>> getSchemaMetadata() {
        List<Map<String, Object>> entities = new ArrayList<>();

        for (EntityType<?> entityType : entityManager.getMetamodel().getEntities()) {
            Map<String, Object> entityInfo = new LinkedHashMap<>();
            entityInfo.put("entityName", entityType.getName());
            entityInfo.put("javaClass", entityType.getJavaType().getSimpleName());
            jakarta.persistence.Table tableAnn = entityType.getJavaType().getAnnotation(jakarta.persistence.Table.class);
            entityInfo.put("tableName", tableAnn != null ? tableAnn.name() : entityType.getName().toLowerCase());

            List<Map<String, String>> fields = new ArrayList<>();
            for (Attribute<?, ?> attr : entityType.getAttributes()) {
                Map<String, String> fieldMap = new LinkedHashMap<>();
                fieldMap.put("name", attr.getName());
                fieldMap.put("javaType", attr.getJavaType().getSimpleName());
                fieldMap.put("associationType", attr.getPersistentAttributeType().name());
                fields.add(fieldMap);
            }
            entityInfo.put("attributes", fields);
            entities.add(entityInfo);
        }

        return ResponseEntity.ok(Map.of(
                "entityCount", entities.size(),
                "entities", entities
        ));
    }

    @GetMapping("/analytics")
    @Operation(summary = "Native MySQL SQL aggregations across jobs, portals, experience levels, and applications")
    public ResponseEntity<Map<String, Object>> getNativeSqlAnalytics() {
        Map<String, Object> analytics = new LinkedHashMap<>();
        analytics.put("jobsByExperience", toLabelCountList(jobRepository.countJobsByExperienceNative()));
        analytics.put("jobsBySource", toLabelCountList(jobRepository.countJobsBySourceNative()));
        analytics.put("jobsByType", toLabelCountList(jobRepository.countJobsByTypeNative()));
        analytics.put("jobsByCategory", toLabelCountList(jobRepository.countJobsByCategoryNative()));
        analytics.put("usersByRole", toLabelCountList(userRepository.countUsersByRoleNative()));
        analytics.put("applicationsByStatus", toLabelCountList(applicationRepository.countApplicationsByStatusNative()));
        return ResponseEntity.ok(analytics);
    }

    @PostMapping("/sql-query")
    @Operation(summary = "Execute safe read-only SQL query against MySQL", description = "Accepts read-only SELECT / SHOW / DESCRIBE / EXPLAIN queries without mutating database state.")
    public ResponseEntity<?> executeReadOnlySql(@RequestBody Map<String, String> payload) {
        String rawSql = payload != null ? payload.get("sql") : null;
        if (rawSql == null || rawSql.isBlank()) {
            return ResponseEntity.badRequest().body(Map.of("success", false, "message", "SQL query cannot be empty."));
        }

        String cleanedSql = rawSql.trim().replaceAll(";+$", "").trim();
        if (cleanedSql.contains(";")) {
            return ResponseEntity.badRequest().body(Map.of("success", false, "message", "Multiple SQL statements are not allowed."));
        }
        if (!READ_ONLY_SQL_START.matcher(cleanedSql).find() || FORBIDDEN_SQL_KEYWORDS.matcher(cleanedSql).find()) {
            return ResponseEntity.status(403).body(Map.of(
                    "success", false,
                    "message", "Only safe read-only queries (SELECT, SHOW, DESCRIBE, EXPLAIN) are permitted in the SQL Workbench."
            ));
        }

        long startMs = System.currentTimeMillis();
        try {
            jdbcTemplate.setMaxRows(100);
            List<Map<String, Object>> rows = jdbcTemplate.queryForList(cleanedSql);
            long elapsedMs = System.currentTimeMillis() - startMs;

            List<String> columns = rows.isEmpty() ? Collections.emptyList() : new ArrayList<>(rows.get(0).keySet());

            return ResponseEntity.ok(Map.of(
                    "success", true,
                    "executedSql", cleanedSql,
                    "rowCount", rows.size(),
                    "executionTimeMs", elapsedMs,
                    "columns", columns,
                    "rows", rows
            ));
        } catch (Exception e) {
            return ResponseEntity.badRequest().body(Map.of(
                    "success", false,
                    "executedSql", cleanedSql,
                    "message", e.getMessage()
            ));
        }
    }

    private List<Map<String, Object>> toLabelCountList(List<Object[]> rawRows) {
        List<Map<String, Object>> list = new ArrayList<>();
        for (Object[] row : rawRows) {
            Map<String, Object> item = new LinkedHashMap<>();
            item.put("label", row[0] != null ? row[0].toString() : "Unknown");
            item.put("count", ((Number) row[1]).longValue());
            list.add(item);
        }
        return list;
    }

    private String sanitizeJdbcUrl(String url) {
        if (url == null) return "";
        return url.replaceAll("password=[^&]*", "password=***");
    }
}
