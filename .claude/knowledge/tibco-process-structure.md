# Understanding TIBCO .process Files

## File Format
TIBCO `.process` files are XML documents that define a workflow (process definition). Key XML elements:

### Root Element
```xml
<pd:ProcessDefinition xmlns:pd="http://xmlns.tibco.com/bw/process/2003"
    xmlns:xsl="http://www.w3.org/1999/XSL/Transform">
```

### Key Sections
- `<pd:name>` - Process name/path
- `<pd:startName>` - Name of the starter activity
- `<pd:startType>` - Input schema for the process
- `<pd:endName>` - Name of the end activity
- `<pd:endType>` - Output schema for the process
- `<pd:activity>` - Individual activity definitions
- `<pd:transition>` - Flow connections between activities
- `<pd:group>` - Grouped activities (loops, transactions, critical sections)

### Activity Structure
```xml
<pd:activity name="ActivityName">
    <pd:type>com.tibco.plugin.xxx/xxxActivity</pd:type>
    <pd:resourceType>...</pd:resourceType>
    <pd:x>...</pd:x>  <!-- Visual position -->
    <pd:y>...</pd:y>
    <config>
        <!-- Activity-specific configuration -->
    </config>
    <pd:inputBindings>
        <!-- XSLT/XPath mappings for input -->
    </pd:inputBindings>
</pd:activity>
```

### Transition Structure
```xml
<pd:transition>
    <pd:from>ActivityA</pd:from>
    <pd:to>ActivityB</pd:to>
    <pd:conditionType>always|xpath|error|otherwise</pd:conditionType>
    <pd:xpath><!-- optional condition --></pd:xpath>
</pd:transition>
```

## Common Activity Type Identifiers
- `com.tibco.plugin.http/HTTPReceiver` - HTTP listener
- `com.tibco.plugin.http/HTTPRequest` - HTTP client call
- `com.tibco.plugin.http/HTTPSendResponse` - Send HTTP response
- `com.tibco.plugin.jdbc/JDBCQuery` - Database query
- `com.tibco.plugin.jdbc/JDBCUpdate` - Database update
- `com.tibco.plugin.jms/JMSQueueSender` - JMS send
- `com.tibco.plugin.jms/JMSQueueReceiver` - JMS receive
- `com.tibco.plugin.mapper/MapperActivity` - Data mapping
- `com.tibco.plugin.xml/XMLParseActivity` - Parse XML
- `com.tibco.plugin.xml/XMLRenderActivity` - Render XML
- `com.tibco.plugin.json/JSONParseActivity` - Parse JSON
- `com.tibco.plugin.json/JSONRenderActivity` - Render JSON
- `com.tibco.plugin.file/FileReadActivity` - Read file
- `com.tibco.plugin.file/FileWriteActivity` - Write file
- `com.tibco.plugin.soap/SOAPRequestReply` - SOAP call
- `com.tibco.plugin.mail/SendMailActivity` - Send email
- `com.tibco.plugin.timer/TimerActivity` - Timer/scheduler

## Migration Analysis Steps
1. Parse the XML to extract all `<pd:activity>` elements
2. Identify the starter activity (entry point)
3. Follow `<pd:transition>` elements to build the execution flow
4. Extract `<config>` for each activity to understand parameters
5. Extract `<pd:inputBindings>` to understand data transformations
6. Map each activity to its Spring Boot equivalent
