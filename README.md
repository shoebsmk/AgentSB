# LangGraph Arithmetic Agent

A modular AI agent built with LangGraph and OpenAI that performs basic arithmetic operations using local tools.

## Features
- **Modular Architecture**: Separate files for tools, state, nodes, and graph logic.
- **Local Tools**: Calculation logic (add, multiply, divide, subtract) runs locally on your machine.
- **OpenAI Integration**: Uses GPT-4o as the decision-making "brain".
- **Environment Management**: Secure API key handling via `.env`.

## Directory Structure
- `main.ts`: Application entry point.
- `test_tools.ts`: Automated validation suite.
- `src/`: Core logic modules.
  - `tools.ts`: Arithmetic tool definitions.
  - `state.ts`: Message state schema.
  - `nodes.ts`: Agent logic and routing.
  - `graph.ts`: Compiled StateGraph assembly.

## Getting Started

### 1. Install Dependencies
```bash
npm install
```

### 2. Configure Environment
Create a `.env` file in the root directory:
```env
OPENAI_API_KEY=your_api_key_here
```

### 3. Run the Agent
```bash
npx tsx main.ts
```

### 4. Run Validation Tests
```bash
npx tsx test_tools.ts
```

## How it Works
The agent uses a **StateGraph** to manage conversation flow. When a user provides a mathematical prompt, the LLM determines which local tool to call. The local code executes the calculation and returns the result to the LLM, which then generates a natural language response.
