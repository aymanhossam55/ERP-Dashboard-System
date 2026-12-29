import { useMutation, useQueryClient } from "@tanstack/react-query";
import apiClient from "../../utils/apiClient";
import { Ticket, TicketMessage } from "../../hooks/tickets/ViewTickets"; // ✅ Import types properly
import { toast } from "react-toastify";

interface CreateMessagePayload {
    ticketId: number;
    content: string;
}

// API call function
const createTicketMessage = async (payload: CreateMessagePayload) => {
    const formData = new FormData();

    formData.append("ticket_id", payload.ticketId.toString());
    formData.append("message", payload.content);

    const response = await apiClient.post("/api/dashboard/clientTicket/createMessage", formData, {
        headers: {
            "Content-Type": "multipart/form-data",
        },
    });
    return response.data;
};

const useCreateTicketMessage = () => {
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: createTicketMessage,

        // ✅ Add explicit return type to context for rollback
        onMutate: async (newMessage: CreateMessagePayload): Promise<{ previousTicket: Ticket | undefined }> => {
            await queryClient.cancelQueries({ queryKey: ["tickets", newMessage.ticketId] });

            const previousTicket = queryClient.getQueryData<Ticket>(["tickets", newMessage.ticketId]);

            // ✅ Make sure optimistic message matches TicketMessage type
            const optimisticMessage: TicketMessage = {
                message: newMessage.content,
                is_admin: 1, // or true if you refactor TicketMessage later
            };

            queryClient.setQueryData<Ticket>(["tickets", newMessage.ticketId], (old) => {
                if (!old) return old;

                return {
                    ...old,
                    messages: [...old.messages, optimisticMessage],
                };
            });

            return { previousTicket };
        },

        onError: (_err, _newMessage, context) => {
            if (context?.previousTicket) {
                queryClient.setQueryData(["tickets", context.previousTicket.id], context.previousTicket);
            }
            toast.error("Failed to add message", { position: "top-center" });
        },

        onSuccess: () => {
            toast.success("Message sent successfully", { position: "top-center" });
        },

        onSettled: (_data, _error, variables) => {
            queryClient.invalidateQueries({ queryKey: ["tickets", variables.ticketId] });
        },
    });
};

export default useCreateTicketMessage;
