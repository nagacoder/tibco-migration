# Skill: Analyze TIBCO Process

## Description
Parses a TIBCO `.process` XML file and produces a structured analysis report.

## Usage
When asked to analyze a TIBCO process file, follow these steps:

## Steps

1. **Read the .process file** and parse its XML structure
2. **Extract metadata**:
   - Process name and path
   - Starter activity type (HTTP, JMS, Timer, etc.)
   - End activity and return type
3. **Catalog all activities**:
   - List each `<pd:activity>` with its name, type, and purpose
   - Note any shared resources referenced
4. **Map the execution flow**:
   - Follow `<pd:transition>` elements to build the sequence
   - Identify conditional branches (`xpath` conditions)
   - Identify error handling paths (`error` condition type)
   - Identify groups (loops, transactions)
5. **Extract data mappings**:
   - Document key `<pd:inputBindings>` transformations
   - Note any XPath expressions used in conditions
6. **Identify external dependencies**:
   - Database connections
   - JMS connections
   - HTTP endpoints called
   - File paths accessed
7. **Output the analysis** in a structured markdown format
8. **Log the analysis** to `.claude/memory/progress.md`

## Output Format
```markdown
## Process: [ProcessName]
- **Starter**: [type] - [details]
- **Activities**: [count]
- **Flow**: [linear / branching / looping]

### Activity Chain
1. [Starter] -> 2. [Activity] -> 3. [Activity] -> ... -> [End]

### Activities Detail
| # | Name | Type | Purpose |
|---|------|------|---------|

### External Dependencies
- DB: [connection details]
- JMS: [queue/topic names]
- HTTP: [endpoints]

### Data Transformations
- [key mappings noted]

### Migration Notes
- [any special considerations]
```
