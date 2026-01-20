import { useState, useEffect } from "react";
import { supabase } from "../lib/supabase";

export function useTodos(userId) {
  const [todos, setTodos] = useState([]);
  const [loading, setLoading] = useState(true);

  const fetchTodos = async () => {
    const { data, error } = await supabase
      .from("todos")
      .select("*")
      // Kita tetap ambil urutan dasar dari DB
      .order("order", { ascending: true });

    if (!error) {
      const sortedData = [...data].sort((a, b) => {
        // Jika A starred dan B tidak, A naik
        if (a.is_starred && !b.is_starred) return -1;
        if (!a.is_starred && b.is_starred) return 1;
        return 0;
      });

      setTodos(sortedData);
    }
    setLoading(false);
  };

  useEffect(() => {
    if (userId) fetchTodos();
  }, [userId]);

  const addTodo = async (task) => {
    const { error } = await supabase.from("todos").insert([
      {
        task,
        user_id: userId,
        order: todos.length,
        is_starred: false,
        status: "todo",
      },
    ]);
    if (!error) fetchTodos();
  };

  const toggleStarred = async (id, currentStarred) => {
    const newOrderValue = !currentStarred ? -1 : todos.length;

    const { error } = await supabase
      .from("todos")
      .update({
        is_starred: !currentStarred,
      })
      .eq("id", id);
    if (!error) fetchTodos();
  };

  const deleteTodo = async (id) => {
    const { error } = await supabase.from("todos").delete().eq("id", id);
    if (!error) fetchTodos();
  };

  const updateOrder = async (newOrder) => {
    setTodos(newOrder); // Optimistic update biar cepet di UI
    const updates = newOrder.map((todo, index) => ({
      id: todo.id,
      order: index,
      task: todo.task,
      user_id: userId,
    }));
    await supabase.from("todos").upsert(updates);
  };

  const renameTask = async (id, newTaskName) => {
    const { error } = await supabase
      .from("todos")
      .update({ task: newTaskName })
      .eq("id", id);
    if (!error) fetchTodos();
  };

  const moveStatus = async (id, currentStatus, direction) => {
    const statuses = ["todo", "on progress", "done"];
    let currentIndex = statuses.indexOf(currentStatus.toLowerCase());

    // Hitung index baru berdasarkan arah panah
    let newIndex = direction === "next" ? currentIndex + 1 : currentIndex - 1;

    if (newIndex >= 0 && newIndex < statuses.length) {
      const { error } = await supabase
        .from("todos")
        .update({ status: statuses[newIndex] })
        .eq("id", id);
      if (!error) fetchTodos();
    }
  };

  return {
    todos,
    loading,
    addTodo,
    toggleStarred,
    deleteTodo,
    updateOrder,
    renameTask,
    moveStatus,
  };
}
