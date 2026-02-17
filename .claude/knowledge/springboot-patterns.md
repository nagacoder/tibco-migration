# Spring Boot Target Patterns for Migration

## Project Structure (Generated Output)
```
output/
├── pom.xml
├── src/main/java/com/example/migration/
│   ├── Application.java
│   ├── config/              # Configuration classes
│   ├── controller/          # REST controllers (from HTTP Receivers)
│   ├── service/             # Business logic (from .process files)
│   ├── repository/          # Data access (from JDBC activities)
│   ├── model/               # DTOs and entities (from schemas)
│   ├── client/              # External service calls (HTTP Request, SOAP)
│   ├── messaging/           # JMS listeners and senders
│   ├── scheduler/           # Timer-based processes
│   └── exception/           # Custom exceptions and handlers
├── src/main/resources/
│   ├── application.yml      # Main config (from Global Variables)
│   ├── application-dev.yml  # Dev profile (from .substvar)
│   └── application-prod.yml # Prod profile (from .substvar)
└── src/test/java/           # Unit and integration tests
```

## Naming Conventions
- TIBCO process `Processes/Order/CreateOrder.process` -> `OrderService.createOrder()` or `OrderController.createOrder()`
- TIBCO subprocess -> Private method or separate `@Service`
- TIBCO shared resource -> `@Configuration` bean

## Standard Dependencies (pom.xml)
```xml
<parent>
    <groupId>org.springframework.boot</groupId>
    <artifactId>spring-boot-starter-parent</artifactId>
    <version>3.2.x</version>
</parent>

<!-- Add based on TIBCO activities found: -->
<!-- HTTP activities     -> spring-boot-starter-web -->
<!-- JDBC activities     -> spring-boot-starter-data-jpa + DB driver -->
<!-- JMS activities      -> spring-boot-starter-activemq / artemis -->
<!-- SOAP activities     -> spring-boot-starter-web-services -->
<!-- Mail activities     -> spring-boot-starter-mail -->
<!-- Scheduler/Timer     -> (included in core, use @EnableScheduling) -->
```

## Error Handling Pattern
```java
// Map TIBCO Catch groups to:
@ControllerAdvice
public class GlobalExceptionHandler {
    @ExceptionHandler(CustomException.class)
    public ResponseEntity<ErrorResponse> handleCustom(CustomException ex) {
        return ResponseEntity.status(ex.getStatus())
            .body(new ErrorResponse(ex.getCode(), ex.getMessage()));
    }
}
```

## Configuration Pattern
```java
// Map TIBCO Global Variables / Module Properties to:
@ConfigurationProperties(prefix = "app.service-name")
public record ServiceConfig(
    String url,
    int timeout,
    int maxRetries
) {}
```
