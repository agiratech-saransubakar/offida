1. Introduction
1.1 Purpose
Offida is a web-based application designed for internal use in an IT company's office to manage hardware assets such as laptops, mice, printers, biometric scanners, and other gadgets. The system streamlines asset tracking, assignment, repair management, network monitoring (via IP and MAC addresses with persistent mappings), and user requests. It ensures efficient resource allocation, reduces downtime due to repairs, and maintains an accurate inventory of devices connected to the office WiFi network, which requires static IP assignments. The system supports manual entry for new devices, automated updates for recurring connections, periodic (every 10 minutes) verification pings to detect unauthorized devices (e.g., from work-from-home workers), and persistent asset-IP associations even after reassignment.
1.2 Target Users

Admins: IT administrators responsible for managing assets, approving requests, monitoring network devices, performing manual entries/updates, and handling suspicious device alerts.
Users/Employees: Office workers who can request assets, view their assigned devices, and surrender (return) assets.

1.3 Key Objectives

Provide a centralized dashboard for asset visibility (available, in-use, under repair), including IP and laptop availability.
Track unique identifiers, MAC addresses, and static IPs for devices with persistent MAC-ID-IP mappings.
Automate network checks by pinging connected IPs every 10 minutes to verify MAC matches, detect unauthorized devices (marked as "suspicious" if unassigned), and generate alerts.
Handle user requests for assets with admin approval workflows, including surrender processes that retain IP assignments.
Categorize devices as "common" (e.g., printers) or "user-assigned" (e.g., laptops under employee names) while tracking ownership history.
Allow admins to manually create or update entries for new or changed devices, including handling cases like work-from-home (WFH) workers returning to the office.

2. Scope
2.1 In-Scope

Asset inventory management with unique IDs and persistent MAC-ID-IP associations.
Dashboard for admins showing comprehensive data (e.g., all laptops, available IPs, available laptops, suspicious devices).
User request system for assets like laptops or mice, including surrender functionality.
Network monitoring: Periodic (every 10 minutes) pings of WiFi-connected devices to validate static IPs and MACs against inventory, flagging unassigned MACs as "suspicious" (e.g., WFH worker devices).
Device categorization (common vs. user-specific) and ownership tracking.
Storage of device details: ID, name, MAC address, IP, assigned user (if applicable), with manual entry options.
Basic user authentication and role-based access.

2.2 Out-of-Scope

Integration with external systems (e.g., HR software, email notifications beyond basic alerts).
Advanced analytics or reporting (e.g., usage trends over time).
Mobile app version (focus on web app).
Payment or procurement modules for new assets.
Real-time monitoring beyond 10-minute interval pings.

3. User Roles and Permissions



Role
Description
Permissions



Admin
IT staff managing the system.
- View/edit asset inventory, including manual creation/updates.- Approve/reject user requests and handle surrenders.- Assign/reassign devices to users while retaining IP.- Mark assets for repair and log defects.- Run network pings (manual or scheduled every 10 minutes) and view alerts for suspicious devices.- Add/remove assets and manage MAC/ID/IP mappings.


User
Employees requesting and using assets.
- Submit requests for assets or surrender assigned assets.- View their assigned devices and history.- Update personal details (e.g., registration ID).


4. Functional Requirements
4.1 Asset Management

Unique ID Generation and Persistence: Each asset must have a unique ID (e.g., "lap01" for laptops, "mouse01" for mice). System auto-generates IDs based on asset type (prefix + sequential number). IDs and MAC addresses are persistent and remain the same once assigned.
Asset Details Storage:
Common fields: ID, Type (e.g., Laptop, Mouse, Printer), Status (Available, In-Use, Under Repair, Suspicious), Defect Description (if under repair), Ownership History (list of past assignees).
Laptop-specific: Name, MAC Address, Static IP (persistent with the device even after surrender).
Network-enabled devices: MAC Address, Static IP, Assigned User (or "Common" for shared devices like printers/biometric scanners).


Manual Entry and Updates:
Admins can manually create new asset entries if needed (e.g., for non-network devices like mice or new laptops from WFH workers).
First-time MAC Detection: When a new MAC connects to WiFi, alert admin for manual entry of ID, MAC, and other details. MAC must be entered or updated manually; system does not auto-detect MACs beyond pings.
Subsequent Updates: From next connection onward, system auto-updates status (e.g., detects via ping and marks as connected/in-use if assigned, or "Suspicious" if unassigned).
ID-MAC Linking: Entering an ID can trigger automatic MAC update if detected, but MAC updates are primarily manual to ensure accuracy.


Categorization and Ownership:
"Common" devices (e.g., printers) not assigned to individuals.
"User-Assigned" devices (e.g., laptops) linked to employee name/registration ID, with MAC, ID, IP, and tracked ownership (current and historical assignees).


Repair Tracking: Admins can mark assets as "Under Repair," log defects (e.g., "screen cracked"), and update status upon resolution.
Surrender Process: When a user surrenders an asset (e.g., laptop), update status to "Available," retain the assigned IP with the device, remove current assignee, and add to ownership history. The asset can then be reassigned to a new user (e.g., WFH worker returning) via request approval.

4.2 Admin Dashboard

Overview Sections:
All Assets: Comprehensive list of all devices (laptops, mice, etc.) with details like ID, MAC, IP, status, assignee, and ownership history.
Available Assets: List of idle devices by type (e.g., available laptops).
In-Use Assets: Devices currently assigned, showing user, IP, MAC, and ownership history.
Repair Queue: Assets needing repair, with defects and estimated fix time.
IP Management: List of all static IPs, showing availability (assigned vs. free), linked devices.
Suspicious Devices: List of devices detected on WiFi with unassigned MACs or IPs, marked as "Suspicious" (e.g., WFH worker laptops not yet registered).
Alerts Section: Display network verification alerts (e.g., MAC-IP mismatches, suspicious devices).


Search and Filter: By ID, type, status, user, IP/MAC, ownership history, or suspicious flag.
Network Monitoring:
Periodic Pings (Every 10 Minutes): Server pings all IPs connected to WiFi every 10 minutes to check if they match the correct MAC in inventory.
Suspicious Device Detection: Any IP with a MAC not assigned to a user or device in the inventory is flagged as "Suspicious" and logged in the dashboard with details (IP, MAC, timestamp).
Validation and Alerts: Compare ping results against stored MACs/IPs; generate alerts for mismatches (e.g., wrong MAC on an IP, unauthorized connection) or suspicious devices.
Manual Trigger: Admins can run pings on-demand.
Watch Mode: System logs and alerts on any detected changes or issues, including suspicious devices.



4.3 User Request System

Request Submission: Users log in and submit requests for assets (e.g., "Request Laptop" with reason and duration) or surrender assigned assets (e.g., "Return Laptop").
Workflow:
Requests/Surrenders appear in Admin's queue.
Admin reviews based on availability and user requirements (e.g., from user registration ID).
Approve Request: Assign asset, update status to "In-Use," link to user (re-register if previously assigned, e.g., for WFH workers), retain/assign static IP.
Approve Surrender: Update to "Available," retain IP, update history.
Reject: Provide reason (e.g., "No availability").


Notifications: Basic in-app alerts for request/surrender status updates.

4.4 Network Integration

Static IP Enforcement: Only static IPs allowed for WiFi connections; IPs persist with devices across assignments.
Device Registration: When assigning, store/update MAC and IP manually if needed (e.g., for WFH worker devices); auto-verify on connections.
Ping Functionality: Use system tools to ping IPs every 10 minutes, list connected devices, and cross-check against inventory.
Validation: Flag discrepancies (e.g., IP in use but MAC mismatch) and unassigned MACs/IPs as "Suspicious" (e.g., WFH worker device not yet in system).
Alert Logging: Store suspicious device logs (IP, MAC, timestamp) for admin review.

4.5 Authentication and Registration

User Login: Simple username/password or integration with office credentials.
Registration ID: Each user has a unique ID (e.g., emp001) for linking assets and tracking ownership.

5. Non-Functional Requirements
5.1 Performance

Response time: < 2 seconds for dashboard loads, searches, and ping results.
Scalability: Handle up to 100 users and 500 assets initially.
Network Pings: Efficient, non-disruptive, running every 10 minutes without overloading the network.

5.2 Security

Role-based access control (RBAC).
Data encryption for sensitive info (e.g., MAC/IP).
Audit logs for asset assignments, changes, manual updates, and suspicious device detections.
Secure against common web vulnerabilities (e.g., SQL injection).

5.3 Usability

Intuitive UI: Web-based, responsive for desktop/mobile.
Error Handling: User-friendly messages (e.g., "Suspicious device detected – MAC not assigned").
Accessibility: Basic WCAG compliance (e.g., alt text for images).

5.4 Reliability

Data Backup: Daily backups of asset database, including ownership history and suspicious device logs.
Uptime: 99% availability.
Error Recovery: Auto-save forms, retry failed pings, and persistent data (e.g., MAC-ID links).

5.5 Technology Stack (Recommended)

Frontend: HTML/CSS/JavaScript with React.js for dynamic dashboards and alerts.
Backend: Node.js/Python (Flask/Django) for logic, database interactions, and ping scheduling.
Database: PostgreSQL/MySQL for storing assets/users, with fields for history and suspicious logs.
Network Tools: Integrate libraries like Python's ping or scapy for IP/MAC checks every 10 minutes.
Scheduling: Use cron jobs or equivalent for periodic pings.
Deployment: Internal server or cloud (e.g., AWS) with VPN access.

6. Data Models (High-Level)
6.1 Asset Table



Field
Type
Description



ID
String
Unique ID (e.g., lap01), persistent.


Type
String
e.g., Laptop, Mouse.


Name
String
Device name (optional).


MAC_Address
String
MAC for network devices, manually updatable.


Static_IP
String
Assigned IP, persistent with device.


Status
Enum
Available, In-Use, Under Repair, Suspicious.


Defect
Text
Repair details.


Assigned_User
Foreign Key
Link to User ID (or "Common").


Ownership_History
Array
List of past assignees and dates.


6.2 User Table



Field
Type
Description



Reg_ID
String
Unique employee ID (e.g., emp001).


Name
String
Full name.


Role
Enum
Admin/User.


6.3 Request Table



Field
Type
Description



Request_ID
Auto
Unique request number.


User_ID
Foreign Key
Requester.


Asset_Type
String
e.g., Laptop (or "Surrender" flag).


Reason
Text
Justification.


Status
Enum
Pending, Approved, Rejected.


Assigned_Asset
Foreign Key
Linked asset ID (if approved).


6.4 Suspicious Device Log



Field
Type
Description



Log_ID
Auto
Unique log entry.


IP
String
Detected IP.


MAC_Address
String
Detected MAC not in inventory.


Timestamp
Datetime
When detected.


Status
Enum
Suspicious, Resolved (after admin action).


7. Assumptions and Dependencies

Office WiFi is configured for static IPs only.
Admins have access to network tools for pings and manual MAC detection (e.g., no firewall blocks).
Initial data entry for existing assets done manually.
Periodic pings (every 10 minutes) run via scheduled tasks (e.g., cron jobs in backend).
WFH workers' devices may connect unexpectedly and need manual registration.
Future expansions: Add email notifications or API integrations if needed.
