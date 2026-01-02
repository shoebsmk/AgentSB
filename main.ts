import "dotenv/config";
import { HumanMessage } from "@langchain/core/messages";
import { agent } from "./src/graph.js";

async function main() {
    const result = await agent.invoke({
        messages: [new HumanMessage("Subtract 10 from 25.")],
    });

    for (const message of result.messages) {
        const text = "text" in message ? message.text : JSON.stringify(message.content);
        console.log(`[${message.type}]: ${text}`);
    }
}

main().catch(console.error);
