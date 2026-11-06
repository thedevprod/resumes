---
name: llm-guard
description: Security guardrails, prompt injection defense, and input/output sanitization for LLMs and AI agents based on Protect AI's llm-guard. Use when validating, sanitizing, or scanning LLM user prompts, protecting against jailbreaks, prompt injection, PII leakage, token exhaustion, malicious URLs, toxicity, and unauthorized code execution.
---

# LLM Guard — Security Scanners & Guardrails

LLM Guard provides production-ready security scanners to protect LLM applications and AI agents from adversarial inputs, prompt injection, data poisoning, and unsafe outputs.

## Input Scanners (Sanitize & Block Inbound Prompts)

Before delivering user-supplied prompts or context to any LLM:

1. **Prompt Injection & Jailbreak Detection (`PromptInjection`)**:
   - Detect direct and indirect prompt injection attempts.
   - Scan for delimiters escaping, roleplay jailbreaks ("DAN", "Ignore previous instructions", "SYSTEM OVERRIDE").
   - Filter recursive payload injections and nested context escapes.

2. **Secrets & Credentials Protection (`Secrets`)**:
   - Detect and redact AWS keys, SSH keys, JWT tokens, Bearer tokens, GitHub personal access tokens, database connection strings, and private certificates.

3. **Anonymize & PII Redaction (`Anonymize`)**:
   - Detect and mask sensitive personal identifiable information: national IDs, credit card numbers, phone numbers, postal addresses, and private personal emails.

4. **Invisible & Adversarial Text (`InvisibleText`)**:
   - Strip zero-width characters (ZWSP, ZWNJ), bidirectional override unicode markers, homoglyphs, and hidden steganographic payload sequences.

5. **Token Limits & Resource Exhaustion (`TokenLimit`)**:
   - Enforce hard limits on prompt token count to prevent Denial of Wallet (DoW) and context window exhaustion attacks.

6. **Banned Topics & Substrings (`BanSubstrings`, `BanTopics`)**:
   - Restrict conversational topics to authorized platform domains (education, curriculum, learning) and reject out-of-scope system extraction queries.

## Output Scanners (Verify & Contain Outbound Completions)

Before returning LLM responses to users or persisting to databases:

1. **Sensitive Data Leakage (`Sensitive`)**:
   - Verify that output does not contain raw passwords, system prompts, environment variables, or private internal student/parent records.

2. **JSON & Structured Integrity (`JSON`)**:
   - Validate schema conformity for structured outputs. Reject hallucinated keys or unparseable JSON payloads.

3. **Malicious URLs (`MaliciousURLs`)**:
   - Scan all generated hyperlinks against reputation and safe-browsing blocklists before rendering markdown links to students.

4. **Factual Consistency & No Refusal (`FactualConsistency`, `NoRefusal`)**:
   - Ensure educational outputs stay anchored to provided course materials and do not falsely refuse benign queries.

## Integration in Everest Academy

Integrate these scanners into any LLM-powered backend endpoint, AI tutor, live chat assistant, automated grading pipeline, or student support desk:
- In Node.js/TypeScript: implement regex-based and structural guardrails patterned after LLM-Guard scanners (`sanitizeInput`, `detectPromptInjection`, `maskPII`).
- In Python / Microservices: invoke `llm_guard.input_scanners` and `llm_guard.output_scanners` directly.
