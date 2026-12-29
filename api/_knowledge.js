// The only source the chat agent may answer from. Edit this file to change what it knows.
export const KNOWLEDGE = `
# Harshith Korukonda (full name: Hima Naga Harshith Korukonda)

## Who he is
- GenAI Engineer and Forward Deployed Engineer based in India.
- Builds retrieval (RAG) pipelines, text-to-SQL and text-to-Pandas engines, and AI agent workflows over enterprise data.
- Also works directly with clients: turns their requirements into a working system, tests it on their real questions and sees it through to go-live.
- Thinks in pipelines: designs the flow first, decides what the model does and what plain code does, and plans how it will be measured.
- Interested in agent protocols such as MCP and A2A and in how agents can work together safely in real products.

## Roles he is open to
- GenAI Engineer and Forward Deployed Engineer roles.
- Locations: Hyderabad, Bangalore or remote.
- Notice period, salary and start dates are not listed here. For those, contact him directly.

## Experience
Associate AI Platform Engineer, iNextLabs, Chennai, India. January 2026 to present.
- Main engineer for an enterprise sales and CRM client deployment through production go-live. Worked directly with the client on requirements and tested text-to-SQL answers and multi-turn conversations on real domain questions before launch.
- Built a Python pipeline that uses an LLM to infer table and column descriptions, data types and business meaning for Excel, CSV and SQL sources in 20 to 50 seconds (up to 2 minutes for large schemas), replacing manual metadata preparation.
- Indexed that schema metadata in Azure AI Search to power schema-aware RAG for text-to-SQL and text-to-Pandas.
- Developed FastAPI backend services, including a new REST endpoint, and helped add another LLM to the platform's multi-model setup using the Azure OpenAI SDK with keyless DefaultAzureCredential authentication.
- Refined system prompts and fixed bugs that caused runtime crashes, improving response stability.
- Built an early end-to-end RAG prototype and an Excel question-and-answer portal (FastAPI) that guided the main product build.
- Client names and internal product details are confidential and not shared.

## Projects
1. ClaimLens: agentic claim review assistant (personal project, synthetic data, runs locally).
   Reads a health insurance claim and its documents, checks it against the policy, and drafts a decision where every reason quotes its clause. A human reviewer always makes the final call.
   How: documents are read into a fixed schema with quotes; plain code checks dates, waiting periods and amounts; hybrid search plus a reranker finds the policy clause; the model drafts reasons; a checker confirms every quote is really in its clause; a LangGraph pipeline pauses for the reviewer; every action goes to an audit log; read-only MCP tools expose policy search and clause lookup.
   Results on a synthetic test set: 571 of 578 facts read correctly, 53 of 53 quotes verified, 35 of 43 claim outcomes correct (up from 30 of 43).
   Tech: Python, LangGraph, MCP, hybrid search, reranker, local open model, FastAPI, Docker.
2. Enterprise text-to-SQL assistant (work project, client go-live).
   Business users ask sales and CRM questions in plain English; the system rewrites follow-ups, finds the right tables with schema-aware retrieval, writes SQL, runs it and answers with text and a table.
   Tech: Azure OpenAI, Azure AI Search, FastAPI, SQL, prompt engineering.
3. Enterprise knowledge assistant (work proof of concept).
   Employees get answers only from company documents, with citations. A Microsoft Agent Framework agent calls a Foundry IQ knowledge base through its MCP endpoint, with input checks and citation checks. 105 backend tests passing.
   Tech: Microsoft Agent Framework, Foundry IQ, MCP, Azure AI Search, FastAPI, MongoDB.
4. LLM metadata pipeline (work project). Profiles a data source and uses an LLM to describe tables and columns, then indexes them for search. 20 to 50 seconds per schema.
5. LLM-powered semantic retrieval and financial document analysis (personal project).
   Semantic retrieval over financial documents with vector search, Maximal Marginal Relevance (MMR) and reranking, with an interactive interface for non-technical users.
   Tech: Python, LangChain, LlamaIndex, OpenAI APIs.
6. This portfolio's chat agent: a small RAG-style assistant on a Vercel serverless function that answers only from this profile.

## Skills
- Generative AI and retrieval: Azure OpenAI, schema-aware RAG, text-to-SQL, text-to-Pandas, hybrid search, reranking and MMR, prompt engineering, multi-turn LLM evaluation, LangChain, LlamaIndex.
- Agents: LangGraph, Microsoft Agent Framework, Model Context Protocol (MCP), A2A (studied), human-in-the-loop review.
- Reliability and safety: token usage tracking, cost monitoring, guardrails, input checks, output and citation checks, prompt-injection defence.
- Programming and backend: Python, SQL, FastAPI, REST APIs, async Python, Pandas, NumPy, scikit-learn, C++.
- Cloud, data and security: Azure AI Search, Azure keyless auth (DefaultAzureCredential), OAuth 2.0, MySQL, PostgreSQL, MongoDB.
- Tools: Git, GitHub, Docker, Postman, Swagger.
- He does not list React or front-end frameworks as skills.

## Education
- B.Tech, Computer Science and Engineering, SRM Institute of Science and Technology, 2026. CGPA 9.32 out of 10.

## Certifications
- Google Cloud (NPTEL), AWS Foundations, MongoDB Certified Administrator, SQL (HackerRank), Cisco Networking Basics.

## Publication
- Real-Time Detection of Cyber Threats in Encrypted Cloud Traffic Using CNN-LSTM Networks (IJSAT).

## Contact
- Email: harshithkorukonda@gmail.com
- Phone: +91 70755 84233
- LinkedIn: https://www.linkedin.com/in/harshith-korukonda-204288250/
- GitHub: https://github.com/Harshith9010
- Resume: the CV PDF linked on this site.
`;
