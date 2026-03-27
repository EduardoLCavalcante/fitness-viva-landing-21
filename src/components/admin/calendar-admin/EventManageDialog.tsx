import { useState, useEffect } from "react";
import { SpecialDate } from "@/integrations/supabase/schema";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Check, Plus, Pencil, Trash2, AlertCircle, Calendar, PartyPopper } from "lucide-react";
import {
  EventFormData,
  EventType,
  EVENT_TYPE_CONFIG,
  NewSpecialDate,
  formatDateDisplay,
  formatDateToStorage,
  getEmptyFormData,
  getEventsForDate,
} from "./types";

// ── Event Card inside the dialog ───────────────────────────────────────────

type ExistingEventCardProps = {
  event: SpecialDate;
  onEdit: (event: SpecialDate) => void;
  onDelete: (id: number) => void;
};

const getIconForType = (type: string) => {
  switch (type) {
    case "fechado":
      return <AlertCircle className="h-4 w-4 text-red-400" />;
    case "evento":
      return <Calendar className="h-4 w-4 text-emerald-400" />;
    case "confraternizacao":
      return <PartyPopper className="h-4 w-4 text-yellow-400" />;
    default:
      return <Calendar className="h-4 w-4 text-gray-400" />;
  }
};

const ExistingEventCard = ({ event, onEdit, onDelete }: ExistingEventCardProps) => {
  const config = EVENT_TYPE_CONFIG[event.type as EventType];

  return (
    <div
      className={`flex items-start justify-between gap-3 p-3 rounded-lg border ${
        config?.bgColor ?? "bg-gray-800"
      } ${config?.borderColor ?? "border-gray-700"}`}
    >
      <div className="flex items-start gap-2 flex-1 min-w-0">
        <div className="mt-0.5">{getIconForType(event.type)}</div>
        <div className="min-w-0">
          <p className={`font-medium text-sm ${config?.textColor ?? "text-gray-200"}`}>
            {event.title}
          </p>
          <span
            className={`inline-block text-[10px] px-1.5 py-0.5 rounded-full mt-1 ${
              config?.bgColor ?? "bg-gray-700"
            } ${config?.textColor ?? "text-gray-300"}`}
          >
            {config?.label ?? "Outro"}
          </span>
          {event.description && (
            <p className="text-xs text-gray-400 mt-1 line-clamp-2">
              {event.description}
            </p>
          )}
        </div>
      </div>
      <div className="flex gap-1 shrink-0">
        <Button
          variant="ghost"
          size="sm"
          onClick={() => onEdit(event)}
          className="h-7 w-7 p-0 text-gray-400 hover:text-white"
        >
          <Pencil size={14} />
        </Button>
        <Button
          variant="ghost"
          size="sm"
          onClick={() => onDelete(event.id)}
          className="h-7 w-7 p-0 text-red-500 hover:text-red-400"
        >
          <Trash2 size={14} />
        </Button>
      </div>
    </div>
  );
};

// ── Event Form ─────────────────────────────────────────────────────────────

type EventFormProps = {
  formData: EventFormData;
  onChange: (data: EventFormData) => void;
  onSubmit: () => void;
  onCancel: () => void;
  isEditing: boolean;
  isSubmitting: boolean;
};

const EventForm = ({
  formData,
  onChange,
  onSubmit,
  onCancel,
  isEditing,
  isSubmitting,
}: EventFormProps) => {
  return (
    <div className="space-y-4 pt-2">
      <div>
        <Label className="text-gray-300 text-sm">Tipo</Label>
        <Select
          value={formData.type}
          onValueChange={(value) =>
            onChange({ ...formData, type: value as EventType })
          }
        >
          <SelectTrigger className="bg-gray-800 border-gray-700 text-white mt-1">
            <SelectValue placeholder="Selecione o tipo" />
          </SelectTrigger>
          <SelectContent className="bg-gray-800 border-gray-700 text-white">
            <SelectItem value="fechado">🔴 Academia Fechada</SelectItem>
            <SelectItem value="evento">🟢 Evento</SelectItem>
            <SelectItem value="confraternizacao">🟡 Confraternização</SelectItem>
          </SelectContent>
        </Select>
      </div>

      <div>
        <Label className="text-gray-300 text-sm">Título</Label>
        <Input
          value={formData.title}
          onChange={(e) => onChange({ ...formData, title: e.target.value })}
          placeholder="Ex: Feriado Nacional"
          className="bg-gray-800 border-gray-700 text-white mt-1"
        />
      </div>

      <div>
        <Label className="text-gray-300 text-sm">Descrição (opcional)</Label>
        <Textarea
          value={formData.description}
          onChange={(e) =>
            onChange({ ...formData, description: e.target.value })
          }
          placeholder="Detalhes sobre o evento..."
          className="bg-gray-800 border-gray-700 text-white mt-1 min-h-[80px]"
        />
      </div>

      <div className="flex justify-end gap-2 pt-2">
        <Button
          variant="outline"
          size="sm"
          onClick={onCancel}
          className="border-gray-700 hover:bg-gray-800 text-gray-300"
        >
          Cancelar
        </Button>
        <Button
          size="sm"
          onClick={onSubmit}
          disabled={isSubmitting || !formData.title.trim()}
          className="bg-maisvida-green hover:bg-green-700 text-white"
        >
          <Check size={14} className="mr-1" />
          {isEditing ? "Salvar" : "Adicionar"}
        </Button>
      </div>
    </div>
  );
};

// ── Main Dialog Component ──────────────────────────────────────────────────

type EventManageDialogProps = {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  selectedDate: Date | null;
  allEvents: SpecialDate[];
  onAdd: (data: NewSpecialDate) => void;
  onUpdate: (event: SpecialDate) => void;
  onDelete: (id: number) => void;
  isSubmitting: boolean;
};

export const EventManageDialog = ({
  open,
  onOpenChange,
  selectedDate,
  allEvents,
  onAdd,
  onUpdate,
  onDelete,
  isSubmitting,
}: EventManageDialogProps) => {
  const [showForm, setShowForm] = useState(false);
  const [editingEvent, setEditingEvent] = useState<SpecialDate | null>(null);
  const [formData, setFormData] = useState<EventFormData>(getEmptyFormData());

  // Reset state when dialog opens/closes or date changes
  useEffect(() => {
    if (open) {
      setShowForm(false);
      setEditingEvent(null);
      setFormData(getEmptyFormData());
    }
  }, [open, selectedDate]);

  if (!selectedDate) return null;

  const dayEvents = getEventsForDate(allEvents, selectedDate);

  const handleStartNew = () => {
    setEditingEvent(null);
    setFormData(getEmptyFormData());
    setShowForm(true);
  };

  const handleStartEdit = (event: SpecialDate) => {
    setEditingEvent(event);
    setFormData({
      title: event.title,
      type: event.type as EventType,
      description: event.description ?? "",
    });
    setShowForm(true);
  };

  const handleCancelForm = () => {
    setShowForm(false);
    setEditingEvent(null);
    setFormData(getEmptyFormData());
  };

  const handleSubmit = () => {
    if (editingEvent) {
      // Update existing
      onUpdate({
        ...editingEvent,
        title: formData.title,
        type: formData.type,
        description: formData.description || null,
      });
    } else {
      // Create new
      onAdd({
        month: formatDateToStorage(selectedDate),
        type: formData.type,
        title: formData.title,
        description: formData.description || null,
      });
    }
    handleCancelForm();
  };

  const handleDelete = (id: number) => {
    if (confirm("Tem certeza que deseja remover este evento?")) {
      onDelete(id);
    }
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="bg-gray-900 border-gray-800 text-white sm:max-w-md">
        <DialogHeader>
          <DialogTitle className="text-white">
            {formatDateDisplay(selectedDate)}
          </DialogTitle>
          <DialogDescription className="text-gray-400">
            Gerencie eventos para esta data.
          </DialogDescription>
        </DialogHeader>

        <div className="space-y-4 py-2">
          {/* Existing events for this day */}
          {dayEvents.length > 0 && (
            <div className="space-y-2">
              <p className="text-xs font-medium text-gray-500 uppercase tracking-wider">
                Eventos neste dia
              </p>
              {dayEvents.map((event) => (
                <ExistingEventCard
                  key={event.id}
                  event={event}
                  onEdit={handleStartEdit}
                  onDelete={handleDelete}
                />
              ))}
            </div>
          )}

          {/* Empty state */}
          {dayEvents.length === 0 && !showForm && (
            <div className="text-center py-6">
              <Calendar className="h-10 w-10 text-gray-700 mx-auto mb-3" />
              <p className="text-sm text-gray-500">
                Nenhum evento para esta data.
              </p>
            </div>
          )}

          {/* Form: add or edit */}
          {showForm ? (
            <div>
              <p className="text-xs font-medium text-gray-500 uppercase tracking-wider mb-2">
                {editingEvent ? "Editando evento" : "Novo evento"}
              </p>
              <EventForm
                formData={formData}
                onChange={setFormData}
                onSubmit={handleSubmit}
                onCancel={handleCancelForm}
                isEditing={!!editingEvent}
                isSubmitting={isSubmitting}
              />
            </div>
          ) : (
            <DialogFooter className="sm:justify-center pt-2">
              <Button
                onClick={handleStartNew}
                className="bg-maisvida-green hover:bg-green-700 text-white w-full sm:w-auto"
              >
                <Plus size={16} className="mr-2" />
                Adicionar Evento
              </Button>
            </DialogFooter>
          )}
        </div>
      </DialogContent>
    </Dialog>
  );
};
