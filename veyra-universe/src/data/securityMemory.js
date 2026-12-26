const securityMemory = [
    {
        id: "authentication-authorisation",
        title: "Authentication & Authorisation",
        icon: "🔐",
        description: "Identity verification, permissions and access control.",
        topics: [
    {
        id: "authentication",
        title: "Authentication",
        definition: "Verifying the identity of a user or system.",
        example: "A user signs in using an email address and password.",
        mitigation: "Use secure password hashing and multi-factor authentication."
    },
    {
        id: "authorisation",
        title: "Authorisation",
        definition: "Determining which resources and actions an identity is permitted to access.",
        example: "An administrator can manage users, while a standard user has restricted permissions.",
        mitigation: "Enforce server-side access control and deny access by default."
    },
    {
        id: "rbac",
        title: "Role-Based Access Control",
        definition: "Assigning permissions according to predefined user roles.",
        example: "A ServiceDesk administrator can assign tickets to support technicians.",
        mitigation: "Apply least privilege and regularly review role permissions."
    },
    {
        id: "password-hashing",
        title: "Password Hashing",
        definition: "Transforming passwords into non-reversible representations for secure storage.",
        example: "Using Argon2id to hash passwords before storing them in PostgreSQL.",
        mitigation: "Use unique salts, appropriate hashing parameters and never store plaintext passwords."
    }
]
    },
    {
        id: "application-security",
        title: "Application Security",
        icon: "🛡️",
        description: "Secure application development and defensive coding.",
        topics: [
    {
        id: "input-validation",
        title: "Input Validation",
        definition: "Checking incoming data against expected types, formats and permitted values.",
        example: "Rejecting a support ticket with an invalid priority or missing required fields.",
        mitigation: "Apply server-side schema validation and allowlist permitted values."
    },
    {
        id: "parameterised-queries",
        title: "Parameterised Queries",
        definition: "Separating SQL instructions from user-supplied data.",
        example: "Using PostgreSQL placeholders such as $1 instead of concatenating user input into SQL statements.",
        mitigation: "Use parameterised queries for all untrusted database inputs."
    },
    {
        id: "api-security",
        title: "API Security",
        definition: "Protecting application programming interfaces against unauthorised access and misuse.",
        example: "Restricting ticket deletion to authorised users.",
        mitigation: "Enforce authentication, authorisation, input validation and rate limiting."
    },
    {
        id: "secure-error-handling",
        title: "Secure Error Handling",
        definition: "Handling application failures without exposing sensitive internal information.",
        example: "Returning a generic HTTP 500 response instead of exposing database credentials or stack traces.",
        mitigation: "Return safe error messages and maintain protected server-side logs."
    }
]
    },
    {
        id: "devsecops",
        title: "DevSecOps Practices",
        icon: "⚙️",
        description: "Integrating security into the software development lifecycle.",
        topics: [
    {
        id: "shift-left-security",
        title: "Shift-Left Security",
        definition: "Integrating security activities early in the software development lifecycle.",
        example: "Reviewing authentication logic before deploying an application.",
        mitigation: "Include security requirements, threat modelling and code reviews from the design phase."
    },
    {
        id: "secure-cicd",
        title: "Secure CI/CD Pipelines",
        definition: "Integrating automated security checks into continuous integration and deployment workflows.",
        example: "Using GitHub Actions to run security scans before deployment.",
        mitigation: "Enforce security gates, restrict pipeline permissions and protect deployment credentials."
    },
    {
        id: "sast",
        title: "Static Application Security Testing",
        definition: "Analysing source code for potential security weaknesses without executing the application.",
        example: "Using Semgrep to identify insecure coding patterns.",
        mitigation: "Automate source code scanning and review findings before merging changes."
    },
    {
        id: "dependency-scanning",
        title: "Dependency Scanning",
        definition: "Identifying known vulnerabilities in third-party software dependencies.",
        example: "Using npm audit or Trivy to detect vulnerable packages.",
        mitigation: "Review security findings, update vulnerable dependencies and monitor new advisories."
    }
]
    },
    {
        id: "cloud-security",
        title: "Cloud Security",
        icon: "☁️",
        description: "Protecting cloud infrastructure, identities and data.",
        topics: [
    {
        id: "iam",
        title: "Identity and Access Management",
        definition: "Managing identities, permissions and access to cloud resources.",
        example: "Assigning an AWS IAM role to an application that requires access to an S3 bucket.",
        mitigation: "Enforce least privilege, multi-factor authentication and regular permission reviews."
    },
    {
        id: "least-privilege",
        title: "Principle of Least Privilege",
        definition: "Granting identities only the permissions necessary to perform their required tasks.",
        example: "Allowing an application to read files from a storage bucket without permission to delete them.",
        mitigation: "Use narrowly scoped permissions and remove unnecessary access."
    },
    {
        id: "shared-responsibility",
        title: "Shared Responsibility Model",
        definition: "Dividing security responsibilities between a cloud provider and its customers.",
        example: "AWS protects its physical infrastructure while customers manage their data and access configurations.",
        mitigation: "Identify security responsibilities according to the cloud service model being used."
    },
    {
        id: "cloud-monitoring",
        title: "Cloud Security Monitoring",
        definition: "Monitoring cloud activity to identify suspicious behaviour and security incidents.",
        example: "Using AWS CloudTrail to investigate unexpected API activity.",
        mitigation: "Enable audit logging, configure security alerts and regularly review suspicious events."
    }
]
    },
    {
        id: "common-vulnerabilities",
        title: "Common Vulnerabilities",
        icon: "⚠️",
        description: "Identifying, understanding and mitigating security weaknesses.",
        topics: [
    {
        id: "sql-injection",
        title: "SQL Injection",
        definition: "A vulnerability where untrusted input alters the intended structure or behaviour of a SQL query.",
        example: "An application constructs database queries by directly concatenating user input.",
        mitigation: "Use parameterised queries, input validation and restricted database permissions."
    },
    {
        id: "xss",
        title: "Cross-Site Scripting",
        definition: "A vulnerability that allows malicious scripts to execute within a user's browser.",
        example: "An application renders untrusted user content as executable HTML.",
        mitigation: "Apply context-aware output encoding, sanitisation and Content Security Policy."
    },
    {
        id: "broken-access-control",
        title: "Broken Access Control",
        definition: "A security weakness that allows users to perform actions or access resources beyond their permissions.",
        example: "A standard user accesses another user's private support ticket.",
        mitigation: "Enforce server-side permission checks and resource ownership validation."
    },
    {
        id: "security-misconfiguration",
        title: "Security Misconfiguration",
        definition: "Security weaknesses introduced through incorrect or insecure system configurations.",
        example: "A production application exposes debugging information or uses default credentials.",
        mitigation: "Apply secure configuration baselines, disable unnecessary services and conduct regular configuration reviews."
    }
]
    }
];

export default securityMemory;