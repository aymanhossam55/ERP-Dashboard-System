import { useMutation, useQueryClient } from "@tanstack/react-query";
import apiClient from "../../utils/apiClient";
import { toast } from "react-toastify";

export interface AddTodoPayload {
    title: string;
    description?: string;
    priority: "low" | "medium" | "high";
    status: "pending" | "completed";
    due_date?: string;
    category?: string;
}

const addTodo = async (todo: AddTodoPayload) => {
    const res = await apiClient.post(`/api/todo/tasks`, todo);
    return res.data;
};

const useAddTodo = () => {
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: addTodo,

        // Optimistic update
        onMutate: async (newTodo) => {
            await queryClient.cancelQueries({ queryKey: ["todos"] });

            const previousTodos = queryClient.getQueryData<any>(["todos"]);

            // Create a fake optimistic task with a temporary ID
            const fakeId = Date.now();
            const optimisticTodo = { id: fakeId, ...newTodo };

            queryClient.setQueryData(["todos"], (old: any) => {
                if (!old) return old;

                const updatedTasks = [...old.data.tasks, optimisticTodo];

                const total_completed = updatedTasks.filter((t: any) => t.status === "completed").length;
                const total_pending = updatedTasks.filter((t: any) => t.status === "pending").length;

                return {
                    ...old,
                    data: {
                        ...old.data,
                        tasks: updatedTasks,
                        stats: {
                            total_tasks: updatedTasks.length,
                            total_completed,
                            total_pending,
                        },
                    },
                };
            });

            return { previousTodos };
        },

        // Rollback on error
        onError: (_err, _newTodo, context) => {
            if (context?.previousTodos) {
                queryClient.setQueryData(["todos"], context.previousTodos);
            }
        },

        // Always refetch to ensure server sync
        onSettled: () => {
            queryClient.invalidateQueries({ queryKey: ["todos"] });
        },
    });
};

export default useAddTodo;
