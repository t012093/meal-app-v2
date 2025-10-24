import * as React from "react";
import { StyleSheet } from "react-nativescript";

interface Message {
    id: number;
    text: string;
    sender: "user" | "bot";
    time: string;
}

export function ChatScreen() {
    const [messages, setMessages] = React.useState<Message[]>([
        {
            id: 1,
            text: "こんにちは！栄養や献立について何でも聞いてください。",
            sender: "bot",
            time: "10:00"
        }
    ]);
    const [inputText, setInputText] = React.useState("");

    const sendMessage = () => {
        if (inputText.trim() === "") return;

        const newMessage: Message = {
            id: messages.length + 1,
            text: inputText,
            sender: "user",
            time: new Date().toLocaleTimeString("ja-JP", { hour: "2-digit", minute: "2-digit" })
        };

        setMessages([...messages, newMessage]);
        setInputText("");

        // ボットの自動返信（デモ用）
        setTimeout(() => {
            const botReply: Message = {
                id: messages.length + 2,
                text: "ご質問ありがとうございます。この機能は現在開発中です。",
                sender: "bot",
                time: new Date().toLocaleTimeString("ja-JP", { hour: "2-digit", minute: "2-digit" })
            };
            setMessages((prev) => [...prev, botReply]);
        }, 1000);
    };

    return (
        <gridLayout rows="*, auto" className="bg-gray-50">
            {/* メッセージエリア */}
            <scrollView row={0} className="p-4">
                <stackLayout>
                    <label className="text-2xl mb-4 font-bold text-center text-blue-600">
                        栄養相談チャット
                    </label>

                    {messages.map((message) => (
                        <stackLayout
                            key={message.id}
                            className={`mb-3 ${
                                message.sender === "user" ? "items-end" : "items-start"
                            }`}
                        >
                            <stackLayout
                                className={`max-w-3/4 p-3 rounded-lg ${
                                    message.sender === "user"
                                        ? "bg-blue-500"
                                        : "bg-white border border-gray-200"
                                }`}
                            >
                                <label
                                    className={`text-base ${
                                        message.sender === "user" ? "text-white" : "text-gray-800"
                                    }`}
                                    textWrap={true}
                                >
                                    {message.text}
                                </label>
                                <label
                                    className={`text-xs mt-1 ${
                                        message.sender === "user" ? "text-blue-100" : "text-gray-500"
                                    }`}
                                >
                                    {message.time}
                                </label>
                            </stackLayout>
                        </stackLayout>
                    ))}
                </stackLayout>
            </scrollView>

            {/* 入力エリア */}
            <gridLayout row={1} columns="*, auto" className="bg-white p-3 border-t border-gray-200">
                <textField
                    col={0}
                    className="border border-gray-300 rounded-lg p-2 mr-2"
                    text={inputText}
                    hint="メッセージを入力..."
                    onTextChange={(args: any) => setInputText(args.value)}
                />
                <button
                    col={1}
                    className="bg-blue-600 text-white rounded-lg px-4"
                    onTap={sendMessage}
                >
                    送信
                </button>
            </gridLayout>
        </gridLayout>
    );
}
