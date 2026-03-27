import { useState } from "react";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { supabase } from "@/integrations/supabase/client";
import { SpecialDate } from "@/integrations/supabase/schema";
import { useToast } from "@/hooks/use-toast";

import { CalendarGrid } from "./calendar-admin/CalendarGrid";
import { CalendarLegend } from "./calendar-admin/CalendarLegend";
import { EventManageDialog } from "./calendar-admin/EventManageDialog";
import { NewSpecialDate } from "./calendar-admin/types";

// ── CalendarEditor (Container / Controller) ────────────────────────────────
// Orchestrates React Query data fetching, mutations, and state.
// Delegates rendering to CalendarGrid, CalendarLegend, and EventManageDialog.

export const CalendarEditor = () => {
  const { toast } = useToast();
  const queryClient = useQueryClient();

  const [selectedDate, setSelectedDate] = useState<Date | null>(null);
  const [dialogOpen, setDialogOpen] = useState(false);

  // ── Data Fetching ──────────────────────────────────────────────────────

  const { data: specialDates = [], isLoading } = useQuery({
    queryKey: ["special_dates"],
    queryFn: async () => {
      const { data, error } = await supabase
        .from("special_dates")
        .select("*")
        .order("month");

      if (error) throw error;
      return data as SpecialDate[];
    },
  });

  // ── Mutations ──────────────────────────────────────────────────────────

  const addDate = useMutation({
    mutationFn: async (date: NewSpecialDate) => {
      const { data, error } = await supabase
        .from("special_dates")
        .insert(date)
        .select()
        .single();

      if (error) throw error;
      return data;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["special_dates"] });
      toast({
        title: "Data adicionada",
        description: "A data especial foi adicionada com sucesso.",
      });
    },
    onError: (error) => {
      console.error(error);
      toast({
        title: "Erro ao adicionar data",
        description: "Ocorreu um erro ao adicionar a data especial.",
        variant: "destructive",
      });
    },
  });

  const updateDate = useMutation({
    mutationFn: async (date: SpecialDate) => {
      const { data, error } = await supabase
        .from("special_dates")
        .update(date)
        .eq("id", date.id)
        .select()
        .single();

      if (error) throw error;
      return data;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["special_dates"] });
      toast({
        title: "Data atualizada",
        description: "A data especial foi atualizada com sucesso.",
      });
    },
    onError: (error) => {
      console.error(error);
      toast({
        title: "Erro ao atualizar data",
        description: "Ocorreu um erro ao atualizar a data especial.",
        variant: "destructive",
      });
    },
  });

  const deleteDate = useMutation({
    mutationFn: async (id: number) => {
      const { error } = await supabase
        .from("special_dates")
        .delete()
        .eq("id", id);

      if (error) throw error;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["special_dates"] });
      toast({
        title: "Data removida",
        description: "A data especial foi removida com sucesso.",
      });
    },
    onError: (error) => {
      console.error(error);
      toast({
        title: "Erro ao remover data",
        description: "Ocorreu um erro ao remover a data especial.",
        variant: "destructive",
      });
    },
  });

  // ── Handlers ───────────────────────────────────────────────────────────

  const handleDateSelect = (date: Date) => {
    setSelectedDate(date);
    setDialogOpen(true);
  };

  const handleAdd = (data: NewSpecialDate) => {
    addDate.mutate(data);
  };

  const handleUpdate = (event: SpecialDate) => {
    updateDate.mutate(event);
  };

  const handleDelete = (id: number) => {
    deleteDate.mutate(id);
  };

  // ── Render ─────────────────────────────────────────────────────────────

  if (isLoading) {
    return (
      <div className="space-y-4">
        <div className="h-8 bg-gray-800 rounded w-48 animate-pulse" />
        <div className="h-[480px] bg-gray-900 rounded-xl animate-pulse" />
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-bold text-white">Calendário de Eventos</h2>
        <p className="text-sm text-gray-500 mt-1">
          Clique em um dia para adicionar ou gerenciar eventos.
        </p>
      </div>

      <CalendarLegend />

      <CalendarGrid events={specialDates} onDateSelect={handleDateSelect} />

      <EventManageDialog
        open={dialogOpen}
        onOpenChange={setDialogOpen}
        selectedDate={selectedDate}
        allEvents={specialDates}
        onAdd={handleAdd}
        onUpdate={handleUpdate}
        onDelete={handleDelete}
        isSubmitting={addDate.isPending || updateDate.isPending}
      />
    </div>
  );
};
