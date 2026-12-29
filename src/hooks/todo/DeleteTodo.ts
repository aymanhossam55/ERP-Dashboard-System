import { useMutation, useQueryClient } from "@tanstack/react-query";
import apiClient from "../../utils/apiClient";
import { toast } from "react-toastify";

const deleteTodo = async (todoId: number) => {
    await apiClient.delete(`api/todo/tasks/${todoId}`);
    return todoId;
};

const useDeleteTodo = () => {
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: deleteTodo,

        // Optimistic update before mutation
        onMutate: async (todoId: number) => {
            await queryClient.cancelQueries({ queryKey: ["todos"] });

            const previousTodos = queryClient.getQueryData<any>(["todos"]);

            queryClient.setQueryData(["todos"], (old: any) => {
                if (!old) return old;
                return {
                    ...old,
                    data: {
                        ...old.data,
                        tasks: old.data.tasks.filter((task: any) => task.id !== todoId),
                        stats: {
                            ...old.data.stats,
                            total_tasks: old.data.stats.total_tasks - 1,
                            total_completed:
                                old.data.stats.total_completed - (old.data.tasks.find((t: any) => t.id === todoId)?.status === "completed" ? 1 : 0),
                            total_pending:
                                old.data.stats.total_pending - (old.data.tasks.find((t: any) => t.id === todoId)?.status === "pending" ? 1 : 0),
                        },
                    },
                };
            });

            return { previousTodos };
        },

        // Rollback if mutation fails
        onError: (_err, _todoId, context) => {
            if (context?.previousTodos) {
                queryClient.setQueryData(["todos"], context.previousTodos);
            }
        },

        // Refetch to ensure backend consistency
        onSettled: () => {
            queryClient.invalidateQueries({ queryKey: ["todos"] });
        },
    });
};

export default useDeleteTodo;
