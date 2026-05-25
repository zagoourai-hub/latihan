"use client";

import * as React from "react";
import { Controller, useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";

import { Button } from "@/components/ui/button";
import { ScrollArea } from "@/components/ui/scroll-area";
import {
  Card,
  CardContent,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";



import {
} from "../ui/input-group";

import { useChatMutation } from "@/features/hook/chat/use-chat";
import chatSchema, {
  ChatbotformValues,
} from "@/features/schema/chat.schema";

import { ChatbotPayload, ChatRole } from "@/features/types/chat";
import z from "zod";
import { Field, FieldError, FieldGroup, FieldLabel } from "../ui/field";
import { Textarea } from "../ui/textarea";


export type MessagePayload = {
  id: string;
  role: ChatRole;
  provider?: string;
  text: string;
  model?: string;
  status?: "pending" | "sent" | "error";
};
export default function ChatbotPage() {
  const chatMutation = useChatMutation();
  const bottomRef = React.useRef<HTMLDivElement>(null);
  const scrollToBottom = () => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }
  const [messages, setMessages] = React.useState<MessagePayload[]>([]);

  const form = useForm<z.infer<typeof chatSchema>>({
    resolver: zodResolver(chatSchema),
    defaultValues: {
      message: "",
    },
  });

  React.useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const onSubmit = async (values: ChatbotformValues) => {

    const userMessage: MessagePayload = {
      id: crypto.randomUUID(),
      role: "user",
      text: values.message,
      status: "pending",
    };

    setMessages((prev) => [...prev, userMessage]);

    try {
      const response = await chatMutation.mutateAsync({
        message: values.message,
      } as ChatbotPayload);
      console.log("Cek hasil AI dari hook:", response);

      const assistantMessage: MessagePayload = {
        id: crypto.randomUUID(),
        role: "assistant",
        text: response.reply,
        status: "sent",
        model: response.model,
        provider: response.provider,
      };

      setMessages((prev) => [...prev, assistantMessage]);
      form.reset();

    } catch (errors: any) {
      const errorMessage =
        errors.response?.data?.message ||
        errors.message ||
        "Maaf, terjadi kesalahan pada server.";
      const assistantMessage: MessagePayload = {
        id: crypto.randomUUID(),
        role: "assistant",
        text: typeof errorMessage === "object" ? errorMessage[0] : errorMessage, // Handle jika NestJS me-return array validasi
        status: "error",
      };

      setMessages((prev) => [...prev, assistantMessage]);
    }
  };

  return (
    <main className="mx-auto flex min-h-screen max-w-4xl items-center justify-center p-4">

      <Card className="flex h-[90vh] w-full flex-col">

        <CardHeader className="border-b">
          <CardTitle>AI Chatbot</CardTitle>
        </CardHeader>

        <CardContent className="flex-1 overflow-hidden p-4">
          <ScrollArea className="h-full pr-4">
            <div className="space-y-4">
              {messages.map((m) => (
                <div
                  key={m.id}
                  className={`flex ${m.role === "user" ? "justify-end" : "justify-start"
                    }`}
                >
                  <div
                    className={`max-w-[80%] rounded-2xl px-4 py-3 text-sm ${m.role === "user"
                        ? "bg-primary text-white"
                        : m.status === "error"
                          ? "bg-red-100 text-red-800"
                          : "bg-gray-100 text-gray-800"
                      }`}
                  >
                    <p className="text-xs opacity-70 mb-0.5 font-semibold">
                      {m.role === "user" ? "Kamu" : "AI"}
                    </p>

                    <p className="whitespace-pre-wrap">{m.text}</p>

                    <div className=" flex items-center mt-3 gap-4 mx-auto border-t border-b border-gray-300/40">
                      {m.provider && (
                        <p className="text-[10px] opacity-50   pt-0.5 uppercase tracking-wider font-bold">
                          🤖 Provider: {m.provider}
                        </p>
                      )}
                      {m.model && (
                        <p className="text-[10px] opacity-50 mt-0.5  pt-0.5 uppercase tracking-wider font-bold">
                          🧠 Model: {m.model}
                        </p>
                      )}
                    </div>
                  </div>
                </div>
              ))}

              <div ref={bottomRef} />
            </div>
          </ScrollArea>

        </CardContent>
      <CardContent>
          <form onSubmit={form.handleSubmit(onSubmit)} className="w-full p-4 border-t">
          <FieldGroup className="w-full max-w-4xl mx-auto " >
            <Controller
              name="message"
              control={form.control}
              render={({ field, fieldState }) => (
                <Field  data-invalid={fieldState.invalid}>
                  <FieldLabel htmlFor={field.name}>
                    Message
                  </FieldLabel>

                  <Textarea
                    {...field}
                    id={field.name}
                    aria-invalid={fieldState.invalid}
                  />

                  {fieldState.invalid && (
                    <FieldError errors={fieldState.error ? [fieldState.error] : undefined} />
                  )}
                </Field>
              )}
            />

            <div className="flex justify-end gap-2 mt-1">
              <Button
                type="button"
                variant="outline"
                onClick={() => form.reset()}
                disabled={chatMutation.isPending}
              >
                Reset
              </Button>
              <Button type="submit" disabled={chatMutation.isPending}>
                {chatMutation.isPending ? "Mengirim..." : "Kirim"}
              </Button>
            </div>
          </FieldGroup>
        </form>
      </CardContent>
        <CardFooter className="border-t p-10">
          <p className="text-xs text-muted-foreground">
            * Chatbot ini menggunakan model AI yang di-host secara lokal dengan Ollama. Pastikan Ollama sudah berjalan untuk mendapatkan balasan dari AI.
          </p>
        </CardFooter>
      </Card>
    </main>
  );
}