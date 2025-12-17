import { Store } from "./Store.js";
import type { Chat, UserId } from "./Store.js";
export interface Room {
    roomId: string;
    chats: Chat[];
}
export declare class InMemoryStore implements Store {
    private store;
    constructor();
    initRoom(roomId: string): void;
    getChats(roomId: string, limit: number, offset: number): Chat[];
    addChat(userId: UserId, name: string, roomId: string, message: string): {
        id: string;
        userId: string;
        name: string;
        message: string;
        upvotes: never[];
    } | undefined;
    upvote(userId: UserId, roomId: string, chatId: string): Chat | undefined;
}
//# sourceMappingURL=InMemoryStore.d.ts.map