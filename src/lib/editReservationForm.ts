// The edit form loads the reservation's values only when the dialog opens.
// List refreshes (realtime, syncs, search typing) must never overwrite what the user is typing.
export function shouldLoadFormValues(wasOpen: boolean, isOpen: boolean): boolean {
  return isOpen && !wasOpen;
}

// An update that matched no row (deleted reservation, missing rights) is a failure, not a success.
export function assertReservationUpdated(rows: { id: string }[] | null | undefined): void {
  if (!rows || rows.length === 0) {
    throw new Error("Aucune réservation n'a été modifiée");
  }
}
