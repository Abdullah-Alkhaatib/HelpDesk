import "./TicketChat.css";
import { useEffect, useState, useRef } from "react";
import { toast } from "react-toastify";
import { getTicketMessages } from "../../services/ticketMessageService";
import { getUserName, getToken, getRole } from "../../services/tokenService";
import type { TicketMessage } from "../../types/ticketMessage";
import { HubConnectionBuilder, HubConnection, LogLevel } from "@microsoft/signalr"; //npm install @microsoft/signalr

interface TicketChatProps {
    ticketId: number;
}

function TicketChat({ ticketId }: TicketChatProps) {
    const [messages, setMessages] = useState<TicketMessage[]>([]);
    const [message, setMessage] = useState("");
    const [loading, setLoading] = useState(true);
    const [sending, setSending] = useState(false);

    const connectionRef = useRef<HubConnection | null>(null);

    const messagedEndRef = useRef<HTMLDivElement | null>(null);

    const startChat = async (isCancelled: () => boolean) => {
        try {
            const connection = new HubConnectionBuilder()
                .withUrl(`${process.env.REACT_APP_API_URL}/ticketChat`, {
                    accessTokenFactory: () => getToken() || ""
                })
                .configureLogging(LogLevel.Error)
                .withAutomaticReconnect()
                .build();

            connectionRef.current = connection;

            connection.onreconnected(async () => {
                try {
                    await connection.invoke("JoinTicket", ticketId);
                } catch (error) {
                    console.error("Failed to rejoin ticket chat:", error);
                    toast.error("Failed to reconnect to chat.");
                }
            });

            // Listen for incoming messages
            connection.on("ReceiveMessage", (newMessage: TicketMessage) => {
                setMessages(prev => {
                    if (prev.some(msg => msg.id === newMessage.id)) {
                        return prev;
                    }

                    return [...prev, newMessage];
                });
            });

            // Start connection
            await connection.start();

            // Join ticket chat room
            await connection.invoke("JoinTicket", ticketId);

            // Load previous messages
            const data = await getTicketMessages(ticketId);
            if (isCancelled()) return;
            setMessages(prev => {
                const allMessages = [...data, ...prev];

                return allMessages.filter((msg, index, self) =>
                    index === self.findIndex(m => m.id === msg.id)
                );
            });

        } catch (error) {
            if (!isCancelled()) {
                console.error("Failed to connect to ticket chat:", error);
                toast.error("Failed to connect to chat.");
            }
        } finally {
            if (!isCancelled()) {
                setLoading(false);
            }
        }
    };

    useEffect(() => {
        let isCancelled = false;

        setMessages([]);
        setMessage("");
        setLoading(true);

        startChat(() => isCancelled);

        return () => {
            isCancelled = true;

            if (connectionRef.current) {
                connectionRef.current.off("ReceiveMessage");
                connectionRef.current.stop();
                connectionRef.current = null;
            }
        };
    }, [ticketId]);

    const handleSendMessage = async (e: React.FormEvent) => {
        e.preventDefault();

        const trimmedMessage = message.trim();

        if (!trimmedMessage) return;

        if (!connectionRef.current ||
            connectionRef.current.state !== "Connected") {
            toast.error("Chat is not connected.");
            return;
        }

        try {
            setSending(true);

            await connectionRef.current.invoke(
                "SendMessage",
                ticketId,
                trimmedMessage
            );

            setMessage("");

        } catch (error) {
            console.error("Failed to send message:", error);
            toast.error("Failed to send message.");
        } finally {
            setSending(false);
        }
    };

    useEffect(() => {
        if (!loading) {
            messagedEndRef.current?.scrollIntoView({ behavior: "smooth" });
        }
    }, [loading, messages]);

    return (
        <div className="ticket-chat">
            <div className="ticket-chat-header">
                <div>
                    <h3>Support Conversation</h3>
                    <p>Communicate with the support team</p>
                </div>
                <span>{messages.length} Messages</span>
            </div>

            <div className="ticket-chat-messages">
                {loading ? (
                    <p className="ticket-chat-placeholder">Loading messages...</p>
                ) : messages.length === 0 ? (
                    <p className="ticket-chat-placeholder">
                        No messages yet. Start the conversation!
                    </p>
                ) : (
                    messages.map(msg => {
                        const isOwnMessage = msg.senderName === getUserName();

                        return (
                            <div
                                key={msg.id}
                                className={`ticket-chat-message ${isOwnMessage ? "own-message" : ""}`}
                            >
                                <div className="ticket-chat-message-info">
                                    <strong>{msg.senderName}</strong>
                                    <span>
                                        {new Date(msg.createdAt).toLocaleString()}
                                    </span>
                                </div>

                                <p>{msg.message}</p>
                            </div>
                        );
                    })
                )}
            </div>

            <div ref={messagedEndRef} />

            {getRole() !== "Admin" && (
                <form className="ticket-chat-form" onSubmit={handleSendMessage}>
                    <input
                        type="text"
                        placeholder="Type your message..."
                        value={message}
                        onChange={e => setMessage(e.target.value)}
                        maxLength={2000}
                        disabled={sending}
                    />

                    <button type="submit" disabled={sending || !message.trim()}>
                        {sending ? "Sending..." : "Send"}
                    </button>
                </form>
            )}
        </div>
    );
}

export default TicketChat;
