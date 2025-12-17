export type UserId = string;
export interface Chat {
    id: string;
    userId: string;
    name: string;
    message: string;
    upvotes: UserId[];
}
export declare abstract class Store {
    constructor();
    initRoom(roomId: string): void;
    getChats(room: string, limit: number, offset: number): void;
    addChat(userId: UserId, name: string, room: string, message: string): void;
    upvote(userId: UserId, chatId: string, room: string): void;
}
//# sourceMappingURL=Store.d.ts.map