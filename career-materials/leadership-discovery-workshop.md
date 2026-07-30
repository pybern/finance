# Leadership pain-point discovery workshop

## Purpose

Convert leadership priorities and frontline friction into a small, evidence-backed
portfolio of automation opportunities. The workshop is not an AI ideation session:
participants may conclude that elimination, simplification, policy change, or
conventional automation is the best intervention.

## Participants

- Accountable business executive
- Process or operations owner
- Two frontline representatives
- Customer experience or proposition representative
- Domain AI Solution Lead (facilitator)
- Data and technology representatives
- Risk, Compliance, Privacy, and Cyber representatives
- Finance or benefits representative

Keep decision-makers in the room. A workshop composed only of innovation and
technology staff cannot commit to process change or realized benefits.

## Pre-work

Request the following without waiting for perfect data:

- Leadership objectives and current scorecard
- Journey or process map, if one exists
- Demand volumes segmented by reason, channel, product, and language
- Handling or cycle time, wait time, transfer rate, and rework
- Complaints, quality findings, control exceptions, and customer feedback
- Current staffing, workload, and known capacity constraints
- Systems, knowledge repositories, and manual workarounds
- Previous automation attempts and reasons they did not scale

Protect customer and employee data. Use aggregated evidence during discovery.

## Agenda

### 1. Frame the outcome

Ask each leader:

- Which measurable outcome are you accountable for?
- Where is current performance materially below ambition?
- What would customers or colleagues notice if this improved?
- Is the intended value capacity release, cost removal, revenue, quality, risk
  reduction, or some combination?

**Output:** one outcome statement with an accountable owner.

### 2. Map the service episode

Map the end-to-end journey rather than one team's procedure:

```text
Trigger → intake → understand → retrieve → decide → communicate → execute
        → record → follow up → resolve
```

For each step record:

- Customer objective
- Colleague activity
- Systems and data
- Wait and processing time
- Handoffs and approvals
- Exceptions and failure demand
- Control purpose
- Emotional or trust risk

**Output:** current-state journey with quantified friction points.

### 3. Diagnose root causes

Classify each friction:

- Avoidable demand or unnecessary work
- Policy or procedural complexity
- Fragmented knowledge
- Unstructured inputs
- Missing data or integration
- Repetitive deterministic activity
- Prediction or classification need
- Language or communication challenge
- Decision-support gap
- Control inconsistency

Use “five whys” carefully. Do not describe “lack of AI” as a root cause.

### 4. Generate intervention options

For each pain point consider:

1. Eliminate the activity.
2. Simplify policy or handoffs.
3. Improve content or knowledge ownership.
4. Digitize intake or workflow.
5. Apply rules, APIs, or workflow automation.
6. Apply predictive ML.
7. Apply grounded GenAI assistance.
8. Permit a bounded agent to take reversible action.

Capture at least one non-AI alternative for every AI proposal.

### 5. Size value and risk

Use ranges when baseline data is incomplete:

```text
Gross capacity = annual volume × addressable time per case
Realizable capacity = gross capacity × adoption × effective coverage
Net benefit = realizable value + avoided loss + incremental contribution
              − build, run, change, and control costs
```

Explicitly distinguish:

- Capacity theoretically released
- Capacity operationally redeployed
- Expense actually removed

Assess customer harm, conduct, privacy, model, cyber, operational, vendor, and
reputational risk. High risk does not automatically mean “do not proceed”; it means
stronger evidence and controls are needed.

### 6. Prioritize and commit

Score candidates using the accompanying scorecard. Select:

- One use case suitable for controlled evidence
- One strategic use case needing dependency resolution
- One foundational capability with cross-domain reuse
- Opportunities to stop or defer

For each selected candidate name:

- Business outcome owner
- Product/solution owner
- Baseline owner
- Control partners
- Data and integration owners
- Frontline design partners

## Discovery question bank

### Executive questions

- What three outcomes receive the most attention in your performance reviews?
- Which problem has resisted previous change programmes?
- Where would you redeploy capacity if it became available?
- Which customer segment or journey carries the greatest strategic importance?
- What evidence would persuade you to scale? What result would make you stop?

### Operations questions

- Which activities consume the most skilled employee time?
- Where do employees copy, paste, search, summarize, reconcile, or rekey?
- Which exceptions represent a small share of volume but a large share of effort?
- Where does work queue, transfer, or return for correction?
- Which metric creates undesirable behavior?

### Frontline questions

- Show me the last difficult case and every system used.
- Which information do you trust, and which do you verify elsewhere?
- What do experienced colleagues know that new colleagues struggle to find?
- Where would automation increase rather than reduce your work?
- What output would you never use without checking?

### Customer questions

- Why did the customer initiate contact?
- Did the customer achieve resolution, not merely complete the interaction?
- Where did the customer repeat information or wait?
- At which moment was empathy, judgement, or accountability essential?
- Which customers could be disadvantaged by a digital or AI-mediated journey?

### Technology and data questions

- Which system is the source of truth for each decision?
- Who owns knowledge freshness, approval, and retirement?
- Are access entitlements available at retrieval time?
- Which languages and document types are material?
- What production monitoring and AI platform capabilities already exist?

### Risk and control questions

- What harm could arise from a plausible wrong answer?
- Which decision must remain human, and what does meaningful review require?
- Which controls are deterministic and should remain so?
- What disclosure, explanation, appeal, and escalation are needed?
- How will incidents be detected, contained, reported, and learned from?

## Use-case charter template

### Problem

- Target user/customer:
- Service episode:
- Observed friction:
- Root cause:
- Baseline:

### Outcome

- Primary measure:
- Guardrail measures:
- Value mechanism:
- Accountable business owner:

### Proposed intervention

- Non-AI changes:
- Automation/AI capability:
- Workflow integration:
- Human decision boundary:
- In scope / out of scope:

### Evidence plan

- Representative test population:
- Offline evaluation:
- Shadow-mode evaluation:
- Controlled trial:
- Success threshold:
- Stop threshold:

### Dependencies and controls

- Data and knowledge:
- Integration:
- Model/vendor:
- Privacy/security:
- Conduct/compliance:
- Operational resilience:
- Support and monitoring:

## Worked example: Contact Centre service copilot

### Hypothesis

For a selected high-volume service reason, permission-aware knowledge assistance and
drafted after-call records can reduce search and wrap-up effort while maintaining or
improving resolution, quality, and customer trust.

### MVP boundary

- One service reason with sufficient representative volume
- One product and one trained employee cohort
- English and Cantonese if both are material to the workflow
- Approved, versioned knowledge only
- Suggestions and drafts; no autonomous customer commitment
- Agent confirmation before recording or action

### Evaluation

**Offline**

- Representative historical and synthetic scenarios
- Answer correctness and completeness
- Citation entailment and source freshness
- Appropriate abstention and escalation
- Prompt-injection and entitlement tests
- Performance segmented by language and complexity

**Shadow mode**

- Compare recommendations with actual agent handling
- Identify retrieval gaps and procedure ambiguity
- No model output shown to customers

**Controlled use**

- Compare against a suitable baseline or control cohort
- Track adoption, edit distance, override reasons, and workflow latency
- Review every material error and high-risk failure

### Balanced scorecard

- First-contact resolution
- Repeat contact
- Avoidable transfer
- Customer effort and complaints
- Search and after-call time
- Quality and compliance
- Agent confidence and adoption
- Unsupported-answer and citation-error rates
- Cost per resolved interaction

## Workshop close

Do not close with a broad list of ideas. Close with:

1. A prioritized decision.
2. A named business owner.
3. Baseline evidence to obtain.
4. An agreed human-control boundary.
5. MVP success and stop criteria.
6. A decision forum for resolving dependencies.
