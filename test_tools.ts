import "dotenv/config";
import { HumanMessage } from "@langchain/core/messages";
import { agent } from "./src/graph.js";

async function runTest(prompt: string) {
    console.log(`\nTesting: "${prompt}"`);
    const result = await agent.invoke({
        messages: [new HumanMessage(prompt)],
    });

    const lastMessage = result.messages.at(-1);
    const text = "text" in lastMessage ? lastMessage.text : JSON.stringify(lastMessage.content);
    console.log(`Response: ${text}`);

    // Check for tool calls in the conversation history
    const toolMessages = result.messages.filter(msg => msg.type === "tool");
    console.log(`Tool calls made: ${toolMessages.length}`);
    for (const msg of toolMessages) {
        console.log(` - [tool]: ${msg.content}`);
    }
}

async function main() {
    const tests = [
        "Add 15 and 27.",
        "Multiply 6 by 9.",
        "Divide 100 by 4.",
        "Subtract 45 from 100.",
    ];

    console.log("🚀 Starting Tool Validation Test...");

    for (const test of tests) {
        try {
            await runTest(test);
        } catch (error) {
            console.error(`❌ Test failed for: "${test}"`, error);
        }
    }

    console.log("\n✅ Tool Validation Complete!");
}

main().catch(console.error);
