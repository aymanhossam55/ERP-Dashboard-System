import { useMutation, useQueryClient } from "@tanstack/react-query";
import apiClient from "../../utils/apiClient";
import { toast } from "react-toastify";

interface UpdateTodoPayload {
    id: number;
    original: Record<string, any>;
    updated: Record<string, any>;
}

const updateTodo = async ({ id, original, updated }: UpdateTodoPayload) => {
    const changedFields: Record<string, any> = {};

    Object.keys(updated).forEach((key) => {
        if (updated[key] !== original[key]) {
            changedFields[key] = updated[key];
        }
    });

    if (Object.keys(changedFields).length === 0) {
        throw new Error("No changes detected.");
    }

    const res = await apiClient.put(`/api/todo/tasks/${id}`, changedFields);
    return res.data;
};

const useUpdateTodo = () => {
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: updateTodo,

        // Optimistic update
        onMutate: async ({ id, original, updated }) => {
            await queryClient.cancelQueries({ queryKey: ["todos"] });

            const previousTodos = queryClient.getQueryData<any>(["todos"]);

            queryClient.setQueryData(["todos"], (old: any) => {
                if (!old) return old;

                const updatedTasks = old.data.tasks.map((task: any) => (task.id === id ? { ...task, ...updated } : task));

                const recalcStats = () => {
                    const total_completed = updatedTasks.filter((t: any) => t.status === "completed").length;
                    const total_pending = updatedTasks.filter((t: any) => t.status === "pending").length;
                    return {
                        total_tasks: updatedTasks.length,
                        total_completed,
                        total_pending,
                    };
                };

                return {
                    ...old,
                    data: {
                        ...old.data,
                        tasks: updatedTasks,
                        stats: recalcStats(),
                    },
                };
            });

            return { previousTodos };
        },

        // Rollback on error
        onError: (error: any, _variables, context) => {
            if (context?.previousTodos) {
                queryClient.setQueryData(["todos"], context.previousTodos);
            }
        },

        // Final refetch to ensure accuracy
        onSettled: () => {
            queryClient.invalidateQueries({ queryKey: ["todos"] });
        },
    });
};

export default useUpdateTodo;
