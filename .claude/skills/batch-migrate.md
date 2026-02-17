# Skill: Batch Migrate Multiple TIBCO Processes

## Description
Orchestrates migration of multiple `.process` files, handling dependencies between them.

## Steps

1. **Discover all .process files** in the `source/` directory
2. **Build dependency graph**:
   - Identify which processes call sub-processes
   - Identify shared resources used across processes
3. **Determine migration order**:
   - Migrate shared resources and utilities first
   - Then standalone sub-processes
   - Then main processes that depend on them
4. **For each process** (in dependency order):
   - Run analyze-process skill
   - Run migrate-process skill
   - Update progress tracker
5. **Generate shared infrastructure**:
   - `pom.xml` with all required dependencies
   - `application.yml` with all configuration
   - `Application.java` main class with required annotations
6. **Generate summary report** in `.claude/memory/migration-report.md`
