# TIBCO Activity to Spring Boot Mapping Reference

## Common TIBCO BW Activities and Their Spring Boot Equivalents

### HTTP / REST
| TIBCO Activity | Spring Boot Equivalent |
|---|---|
| `HTTP Receiver` | `@RestController` + `@GetMapping` / `@PostMapping` |
| `HTTP Request` (Send HTTP) | `RestTemplate` / `WebClient` |
| `Send HTTP Response` | Controller return value / `ResponseEntity` |

### JMS / Messaging
| TIBCO Activity | Spring Boot Equivalent |
|---|---|
| `JMS Queue Receiver` | `@JmsListener` |
| `JMS Queue Sender` | `JmsTemplate.convertAndSend()` |
| `JMS Topic Subscriber` | `@JmsListener` with topic destination |
| `JMS Topic Publisher` | `JmsTemplate` with topic |
| `Wait for JMS Queue Message` | `JmsTemplate.receiveAndConvert()` |

### Database / JDBC
| TIBCO Activity | Spring Boot Equivalent |
|---|---|
| `JDBC Query` | `JdbcTemplate.query()` / Spring Data JPA `@Query` |
| `JDBC Update` | `JdbcTemplate.update()` / JPA `save()` |
| `JDBC Call Procedure` | `SimpleJdbcCall` / `@Procedure` |
| `SQL Direct` | `JdbcTemplate.execute()` |

### XML / Data Transformation
| TIBCO Activity | Spring Boot Equivalent |
|---|---|
| `Mapper Activity` | Java method / MapStruct / manual mapping |
| `Parse XML` | `JAXB.unmarshal()` / Jackson XML |
| `Render XML` | `JAXB.marshal()` / Jackson XML |
| `Transform XML (XSLT)` | `javax.xml.transform.Transformer` |
| `Parse JSON` | `ObjectMapper.readValue()` |
| `Render JSON` | `ObjectMapper.writeValueAsString()` |

### File Operations
| TIBCO Activity | Spring Boot Equivalent |
|---|---|
| `Read File` | `Files.readString()` / `ResourceLoader` |
| `Write File` | `Files.writeString()` / `BufferedWriter` |
| `Copy File` | `Files.copy()` |
| `Remove File` | `Files.delete()` |
| `List Files` | `Files.list()` / `DirectoryStream` |
| `Create Directory` | `Files.createDirectories()` |

### Flow Control
| TIBCO Activity | Spring Boot Equivalent |
|---|---|
| `Group (iterate)` | `for` / `forEach` loop |
| `Group (repeat until true)` | `while` / `do-while` loop |
| `Group (transaction)` | `@Transactional` |
| `Group (critical section)` | `synchronized` / `ReentrantLock` |
| `Transition (condition)` | `if-else` / `switch` |
| `Catch / Rethrow` | `try-catch` / `@ExceptionHandler` |
| `Generate Error` | `throw new CustomException()` |
| `Sleep` | `Thread.sleep()` / `@Scheduled` delay |

### SOAP / Web Services
| TIBCO Activity | Spring Boot Equivalent |
|---|---|
| `SOAP Request Reply` | `WebServiceTemplate` (Spring WS) |
| `SOAP Event Source` | `@Endpoint` (Spring WS) |
| `SOAP Send Reply` | `@ResponsePayload` |

### Email
| TIBCO Activity | Spring Boot Equivalent |
|---|---|
| `Send Mail` | `JavaMailSender.send()` |

### Timer / Scheduler
| TIBCO Activity | Spring Boot Equivalent |
|---|---|
| `Timer` | `@Scheduled(fixedRate=...)` |
| `Wait` | `Thread.sleep()` / `ScheduledExecutorService` |

### Global Variables / Properties
| TIBCO Concept | Spring Boot Equivalent |
|---|---|
| `Global Variable` | `application.yml` property + `@Value` |
| `Module Property` | `@ConfigurationProperties` |
| `Substitution Variable (.substvar)` | Spring profiles + `application-{profile}.yml` |

## Process Structure Mapping
| TIBCO Concept | Spring Boot Equivalent |
|---|---|
| `.process` file | `@Service` class or `@RestController` |
| `Starter Activity` | Entry point method / `@EventListener` |
| `Sub-process (inline)` | Private method call |
| `Sub-process (standalone)` | Separate `@Service` with `@Autowired` |
| `Shared Variable` | `@Component` singleton bean / Redis cache |
| `Process Variable` | Local method variable |
| `Error Handler (scope)` | `try-catch` block / `@ControllerAdvice` |
