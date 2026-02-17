  tibco/                                                                                                    
  ├── CLAUDE.md                          # Project instructions for Claude
  ├── source/                            # Put your TIBCO .process files here                               
  ├── output/                            # Generated Spring Boot project goes here                          
  └── .claude/
      ├── knowledge/
      │   ├── tibco-activity-mapping.md  # TIBCO activity -> Spring Boot mapping table
      │   ├── tibco-process-structure.md # How to parse .process XML files
      │   └── springboot-patterns.md     # Target project structure & conventions
      ├── skills/
      │   ├── analyze-process.md         # Skill: analyze a single .process file
      │   ├── migrate-process.md         # Skill: convert a .process to Spring Boot
      │   └── batch-migrate.md           # Skill: orchestrate migration of all files
      └── memory/
          ├── context.md                 # Project config (packages, versions, etc.)
          ├── decisions.md               # Architecture decision log
          └── progress.md                # Migration progress tracker


  What each folder does:

  - knowledge/ - Reference material Claude reads before migrating. Contains the mapping tables (TIBCO
  activity -> Spring Boot equivalent) and structural docs for parsing .process XML
  - skills/ - Step-by-step playbooks for repeatable tasks: analyzing a process, migrating it, and
  batch-migrating all files
  - memory/ - Persistent state across sessions: what's been migrated, what decisions were made, and project
  configuration

  Next steps:
  1. Copy your TIBCO .process files (and any .substvar, shared resources) into ./source/
  2. Update .claude/memory/context.md with your actual package name, TIBCO version, etc.
  3. Then we can start analyzing and migrating process by process