import { useState } from "react";
import { MessageSquare, MoreHorizontal, Pencil, Plus, Trash2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import {
  Dialog, DialogContent, DialogFooter, DialogHeader, DialogTitle,
} from "@/components/ui/dialog";
import {
  AlertDialog, AlertDialogAction, AlertDialogCancel, AlertDialogContent, AlertDialogDescription,
  AlertDialogFooter, AlertDialogHeader, AlertDialogTitle,
} from "@/components/ui/alert-dialog";
import { groupConversations } from "@/lib/assistantHistory";
import { cn } from "@/lib/utils";

export type Conversation = { id: string; title: string; updated_at: string };

type Props = {
  conversations: Conversation[];
  activeId: string | null;
  disabled: boolean;
  isLoading: boolean;
  onSelect: (id: string | null) => void;
  onRename: (id: string, title: string) => void;
  onDelete: (id: string) => void;
};

export function ConversationList({ conversations, activeId, disabled, isLoading, onSelect, onRename, onDelete }: Props) {
  const [renaming, setRenaming] = useState<Conversation | null>(null);
  const [title, setTitle] = useState("");
  const [deleting, setDeleting] = useState<Conversation | null>(null);

  const submitRename = () => {
    if (renaming && title.trim()) onRename(renaming.id, title.trim().slice(0, 120));
    setRenaming(null);
  };

  return (
    <div className="flex h-full flex-col gap-3">
      <Button onClick={() => onSelect(null)} disabled={disabled} className="w-full justify-start gap-2 bg-gradient-gold hover:opacity-90">
        <Plus className="h-4 w-4" />
        Nouvelle discussion
      </Button>

      <nav aria-label="Historique des discussions" className="flex-1 space-y-4 overflow-y-auto pr-1">
        {isLoading && <p className="px-2 text-xs text-muted-foreground">Chargement…</p>}
        {!isLoading && conversations.length === 0 && (
          <p className="px-2 text-xs text-muted-foreground">Vos discussions apparaîtront ici.</p>
        )}
        {groupConversations(conversations).map((group) => (
          <div key={group.label}>
            <p className="mb-1 px-2 text-[11px] font-medium uppercase tracking-wide text-muted-foreground">{group.label}</p>
            <ul className="space-y-0.5">
              {group.items.map((c) => (
                <li
                  key={c.id}
                  className={cn(
                    "group flex items-center rounded-lg transition-colors",
                    c.id === activeId ? "bg-primary/15 text-foreground" : "text-muted-foreground hover:bg-accent/20 hover:text-foreground",
                  )}
                >
                  <button
                    type="button"
                    disabled={disabled}
                    onClick={() => onSelect(c.id)}
                    aria-current={c.id === activeId ? "true" : undefined}
                    className="flex min-w-0 flex-1 items-center gap-2 px-2 py-2 text-left text-sm disabled:opacity-60"
                  >
                    <MessageSquare className="h-3.5 w-3.5 flex-shrink-0" />
                    <span className="truncate">{c.title}</span>
                  </button>
                  <DropdownMenu>
                    <DropdownMenuTrigger asChild>
                      <Button variant="ghost" size="icon" disabled={disabled} className="h-7 w-7 flex-shrink-0" aria-label={`Options de « ${c.title} »`}>
                        <MoreHorizontal className="h-4 w-4" />
                      </Button>
                    </DropdownMenuTrigger>
                    <DropdownMenuContent align="end">
                      <DropdownMenuItem onSelect={() => { setTitle(c.title); setRenaming(c); }}>
                        <Pencil className="mr-2 h-4 w-4" /> Renommer
                      </DropdownMenuItem>
                      <DropdownMenuItem onSelect={() => setDeleting(c)} className="text-destructive focus:text-destructive">
                        <Trash2 className="mr-2 h-4 w-4" /> Supprimer
                      </DropdownMenuItem>
                    </DropdownMenuContent>
                  </DropdownMenu>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </nav>

      <Dialog open={!!renaming} onOpenChange={(open) => !open && setRenaming(null)}>
        <DialogContent>
          <DialogHeader><DialogTitle>Renommer la discussion</DialogTitle></DialogHeader>
          <form onSubmit={(e) => { e.preventDefault(); submitRename(); }} className="space-y-4">
            <Input value={title} onChange={(e) => setTitle(e.target.value)} aria-label="Titre de la discussion" maxLength={120} autoFocus />
            <DialogFooter>
              <Button type="button" variant="ghost" onClick={() => setRenaming(null)}>Annuler</Button>
              <Button type="submit" disabled={!title.trim()}>Enregistrer</Button>
            </DialogFooter>
          </form>
        </DialogContent>
      </Dialog>

      <AlertDialog open={!!deleting} onOpenChange={(open) => !open && setDeleting(null)}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Supprimer cette discussion ?</AlertDialogTitle>
            <AlertDialogDescription>« {deleting?.title} » et tous ses messages seront définitivement supprimés.</AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel>Annuler</AlertDialogCancel>
            <AlertDialogAction
              onClick={() => { if (deleting) onDelete(deleting.id); setDeleting(null); }}
              className="bg-destructive text-destructive-foreground hover:bg-destructive/90"
            >
              Supprimer
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </div>
  );
}
