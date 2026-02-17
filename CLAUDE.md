# TIBCO to Spring Boot Migration Project

## Project Overview
This project migrates TIBCO BusinessWorks processes (`.process` files) to Spring Boot Java microservices using agentic Claude AI.

## Directory Structure
```
tibco/
├── CLAUDE.md                  # This file - project instructions for Claude
├── .claude/
│   ├── skills/                # Reusable migration skills/commands
│   ├── knowledge/             # Reference docs for TIBCO and Spring Boot patterns
│   └── memory/                # Migration state, decisions, and context
├── source/                    # TIBCO source files (.process, .substvar, shared resources)
└── output/                    # Generated Spring Boot project
```

## Migration Workflow
1. **Analyze** - Parse TIBCO `.process` XML files and catalog all activities
2. **Map** - Map TIBCO activities to Spring Boot equivalents
3. **Generate** - Generate Spring Boot code from the mappings
4. **Validate** - Review generated code for correctness

## Key Conventions
- Read `.claude/knowledge/` files before starting any migration task
- Log migration decisions in `.claude/memory/decisions.md`
- Track progress in `.claude/memory/progress.md`
- Use skills in `.claude/skills/` for repeatable migration patterns
- Always preserve business logic intent from the original TIBCO process
- Generate clean, idiomatic Spring Boot code (not literal translations)
