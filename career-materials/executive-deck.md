# Executive deck: From AI ambition to measurable operating impact

Audience: WPB Hong Kong business and functional leadership  
Purpose: demonstrate an approach to discovering, proving, and scaling automation
opportunities across Contact Centre, Wealth Management, and Insurance.

---

## Slide 1 — From AI ambition to measurable operating impact

**Subtitle:** Leadership engagement approach for Contact Centre, Wealth Management,
and Insurance

**Message:** Start with customer and employee journeys, not a catalogue of AI tools.

**Speaker note:**  
My objective is not to maximize the number of AI pilots. It is to improve customer
outcomes, release employee capacity, reduce operational risk, and create measurable
economic value. AI is one instrument within a broader transformation toolkit.

---

## Slide 2 — The mandate: convert friction into value

### Customer
- Faster, more consistent resolution
- More relevant and timely support
- Human accountability at consequential moments

### Colleague
- Less searching, rekeying, summarizing, and checking
- Better information at the point of decision
- More time for judgement and relationship building

### Enterprise
- Lower failure demand and rework
- Higher quality and control consistency
- Reusable capabilities instead of disconnected pilots

**Headline:** Success is realized business value—not model sophistication.

**Discussion prompt:** Which outcome has the greatest leadership urgency today?

---

## Slide 3 — Engage leadership around six questions

1. **Outcome:** What result are you accountable for improving?
2. **Friction:** Where do customers or colleagues lose time, confidence, or value?
3. **Economics:** What are the volume, unit cost, rework, and opportunity cost?
4. **Constraint:** What policy, data, technology, or control issue causes the friction?
5. **Intervention:** What is the least complex change that can solve it?
6. **Evidence:** What must an MVP prove before investment scales?

**Speaker note:**  
The conversation should move from anecdote to an evidence-backed problem statement.
I would triangulate leadership priorities, frontline observation, customer feedback,
and operating data rather than accepting the first proposed solution.

---

## Slide 4 — Fix the workflow, not merely one task

### Intervention ladder

1. **Eliminate** — remove unnecessary demand, approval, or reporting.
2. **Simplify** — change policy, handoffs, scripts, or operating procedures.
3. **Digitize** — create structured intake and straight-through workflow.
4. **Automate** — use rules, APIs, orchestration, or robotic automation.
5. **Predict** — apply ML to classification, propensity, routing, or anomaly detection.
6. **Assist** — use grounded GenAI for knowledge, drafting, summarization, and coaching.
7. **Act** — permit bounded agents to execute reversible, observable tasks.

**Decision rule:** Use the least complex intervention that meets the business and
control requirements.

**Speaker note:**  
Automating a broken process can increase failure volume. GenAI should not compensate
for avoidable policy complexity or missing system integration.

---

## Slide 5 — Three domains, one reusable transformation engine

### Contact Centre
- Agent knowledge and real-time guidance
- After-call work automation
- Intelligent routing and interaction quality

### Wealth Management
- Relationship-manager preparation and knowledge
- Client-meeting follow-through
- Suitability and documentation assistance

### Insurance
- Application and claims intake
- Underwriter or claims-handler assistance
- Adviser service and quality controls

### Shared capabilities
- Permission-aware retrieval
- Document intelligence
- Multilingual evaluation
- Workflow orchestration
- Human approval and audit
- Monitoring and reusable controls

**Speaker note:**  
The use cases differ, but much of the technical and governance foundation can be
reused. This reduces marginal delivery cost and prevents domain-specific point
solutions from proliferating.

---

## Slide 6 — Opportunity portfolio: value without losing control

| Domain | Near-term opportunity | Value mechanism | Principal safeguard |
|---|---|---|---|
| Contact Centre | Agent assist + automated wrap-up | Capacity, consistency, resolution | Grounded answers; agent confirmation |
| Contact Centre | Interaction QA and coaching | Coverage, conduct, development | Sampling validation; employee transparency |
| Wealth | RM meeting preparation | Preparation time, client relevance | Entitlements, citations, approved sources |
| Wealth | Suitability-document assistant | Quality, rework, control consistency | Human accountability; deterministic checks |
| Insurance | Claims intake and triage | Cycle time, touch reduction | No autonomous adverse decision |
| Insurance | Underwriting case preparation | Capacity, evidence consistency | Explainability; underwriter approval |

**Message:** Begin with assistive, measurable workflows; earn the right to automate
more consequential actions.

---

## Slide 7 — Flagship case: Contact Centre service copilot

### Current friction
- Knowledge fragmented across multiple repositories
- Agents navigate several systems during a live interaction
- Manual notes, disposition, and follow-up create after-call work
- Quality review covers only a sample and arrives too late

### Target experience

```text
Customer intent
    → context-aware retrieval
    → cited guidance / next-best action
    → agent judgement and response
    → draft summary + disposition + follow-up
    → agent confirms
    → CRM update and quality signals
```

### MVP boundary
- One high-volume call reason
- One trained agent cohort
- Approved knowledge sources
- Draft-and-confirm actions only
- Shadow evaluation before live use

**Speaker note:**  
The first release should optimize a complete service episode, not just introduce a
chat window. Integration and knowledge quality are likely to matter more than marginal
differences between frontier models.

---

## Slide 8 — Measure the full value equation

### Customer outcomes
- First-contact resolution
- Repeat contact within an agreed window
- Complaints and avoidable transfers
- Customer effort and satisfaction

### Colleague outcomes
- Knowledge-search and after-call time
- Agent quality and confidence
- Training speed and adoption
- Override, edit, and abandonment rates

### Enterprise outcomes
- Cost per resolved interaction
- Rework and control exceptions
- Capacity released and demonstrably redeployed
- Incremental revenue or avoided loss, where applicable

### Guardrail metrics
- Unsupported-answer rate
- Citation correctness
- Material error severity
- Data leakage and policy violations
- Performance by language and customer segment

**Warning:** Containment or average handling time alone can reward poor customer
outcomes.

---

## Slide 9 — Prove value through controlled evidence

### Discover
- Establish baseline and segment the workflow
- Observe colleagues and analyze failure demand
- Confirm accountable business owner

### Shape
- Define value and risk hypotheses
- Map data, integration, and control dependencies
- Agree success and stop criteria

### Prove
- Offline evaluation with representative cases
- Shadow mode and adversarial testing
- Controlled user trial with qualitative research

### Scale
- Integrate into the system of work
- Update procedures, training, and capacity plans
- Monitor value, risk, drift, and adoption

### Exit criteria
- Material quality thresholds met
- Benefit demonstrated against baseline
- Controls approved and support model established
- Business owner accepts benefit accountability

---

## Slide 10 — Controls are product requirements

| Risk | Design response | Evidence |
|---|---|---|
| Hallucination or outdated content | Approved retrieval, citations, abstention | Accuracy and citation test set |
| Inappropriate customer outcome | Human approval; bounded scope | Override and material-error review |
| Data leakage | Entitlements, minimization, redaction | Access and exfiltration testing |
| Bias or language disparity | Segmented test sets and thresholds | Cantonese/Mandarin/English results |
| Prompt or tool abuse | Input controls, tool allowlists, isolation | Adversarial test report |
| Model/vendor change | Versioning, regression gates, fallback | Change and rollback records |
| Unclear accountability | Named business/model/control owners | Signed use-case record |

**Regulatory context:** HKMA expectations emphasize governance, fairness,
transparency, privacy, validation, and human control. SFC expectations apply across
the model lifecycle and treat investment advice, recommendations, and research as
high-risk applications.

---

## Slide 11 — Prioritize a portfolio, not a list of ideas

### Weighted score
- Customer and colleague value — **25%**
- Financial value — **20%**
- Feasibility and data readiness — **15%**
- Speed to evidence — **15%**
- Risk tractability — **15%**
- Reusability — **10%**

### Portfolio decisions
- **Quick wins:** high value, evidence available, manageable controls
- **Strategic bets:** substantial value with integration or policy dependencies
- **Foundations:** knowledge, data, evaluation, orchestration, and controls
- **Stop / defer:** weak economics, unclear ownership, or unacceptable risk

**Gate:** No MVP begins without a business owner, baseline, benefit hypothesis,
control classification, and explicit scale/stop criteria.

---

## Slide 12 — A federated operating model

### Business owner
Owns the process, customer outcome, adoption, and realized benefit.

### Domain AI Solution Lead
Frames opportunities, designs the solution, aligns stakeholders, and owns the roadmap.

### Central AI development pod
Builds MVPs and reusable platform capabilities; supports production engineering.

### Operations and frontline
Co-design workflows, validate usability, update procedures, and drive adoption.

### Risk, Compliance, Legal, Privacy, and Cyber
Set proportionate controls and provide independent challenge.

### Data and Technology
Own data products, integration, resilience, monitoring, and production support.

### Vendors
Supply differentiated capability under measurable performance, security, and exit
obligations.

**Speaker note:**  
The domain lead is the translator and product owner across these groups—not an
innovation lab operating separately from the business.

---

## Slide 13 — Vendor choice starts with the use case

Evaluate vendors using a representative, blinded benchmark:

- Domain accuracy and groundedness
- Cantonese, Mandarin, and English quality
- Security, deployment model, and data ownership
- Tool use, latency, throughput, and resilience
- Evaluation, observability, and audit capabilities
- Integration with the approved technology estate
- Regulatory support and contractual accountability
- Unit economics at expected production volume
- Concentration risk, portability, and exit provisions

**Context:** HSBC has publicly announced strategic partnerships with Mistral AI and
Google Cloud. Public information does not establish the approved platform or model
for this specific team, so internal architecture and procurement constraints must be
validated.

**Principle:** Preserve model portability where practical; do not confuse a strategic
vendor relationship with a fit-for-purpose decision.

---

## Slide 14 — Leadership decisions required

1. Which customer or colleague outcome should anchor the first value stream?
2. Who owns the end-to-end process and realized benefit?
3. Which baseline data can be made available?
4. Which risk appetite and human-control boundary applies?
5. Which shared capabilities already exist in the central AI pod?
6. What must the MVP prove for leadership to scale—or stop?

### Proposed next step

Select one value stream and produce:

- Validated journey and pain-point map
- Quantified baseline and value hypothesis
- Prioritized intervention options
- MVP charter with controls and exit criteria
- Named cross-functional delivery team

**Closing statement:**  
The goal is not AI adoption. The goal is a better operating model, with AI used where
it creates defensible customer, colleague, and enterprise value.
