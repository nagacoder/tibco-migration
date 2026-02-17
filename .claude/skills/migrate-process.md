# Skill: Migrate TIBCO Process to Spring Boot

## Description
Converts an analyzed TIBCO `.process` file into Spring Boot Java code.

## Prerequisites
- The process should be analyzed first (use analyze-process skill)
- Read `.claude/knowledge/tibco-activity-mapping.md` for mapping reference
- Read `.claude/knowledge/springboot-patterns.md` for target patterns

## Steps

1. **Determine the entry point type**:
   - HTTP Receiver -> `@RestController`
   - JMS Receiver -> `@Component` with `@JmsListener`
   - Timer -> `@Component` with `@Scheduled`
   - Subprocess only -> `@Service`

2. **Create the service class**:
   - Map the process name to a Java class name
   - Place in the appropriate package based on type
   - Inject dependencies via constructor injection

3. **Convert each activity** following the execution flow:
   - Use `.claude/knowledge/tibco-activity-mapping.md` as reference
   - Translate XPath/XSLT input bindings to Java code
   - Preserve the conditional logic from transitions
   - Convert groups to appropriate Java constructs

4. **Handle data transformation**:
   - Create DTOs/models for input/output schemas
   - Use MapStruct or manual mapping for complex transformations
   - Preserve field names where possible

5. **Handle error paths**:
   - Convert Catch groups to try-catch blocks
   - Map TIBCO error codes to custom exceptions
   - Add `@ExceptionHandler` for REST endpoints

6. **Extract configuration**:
   - Move hardcoded values to `application.yml`
   - Use `@Value` or `@ConfigurationProperties`

7. **Write output files** to `output/src/main/java/...`

8. **Update progress** in `.claude/memory/progress.md`

## Quality Checklist
- [ ] All activities from the process are accounted for
- [ ] Error handling is preserved
- [ ] Configuration is externalized
- [ ] No hardcoded connection strings or credentials
- [ ] Code follows Spring Boot conventions
- [ ] Method names are descriptive and use camelCase
