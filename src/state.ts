import { MessagesAnnotation, Annotation } from "@langchain/langgraph";

export const MessagesState = Annotation.Root({
    ...MessagesAnnotation.spec,
    llmCalls: Annotation<number>({
        reducer: (x, y) => x + y,
        default: () => 0,
    }),
});

// Extract the state type for function signatures
export type MessagesStateType = typeof MessagesState.State;
