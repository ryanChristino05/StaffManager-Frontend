export const formatDateTime = (dateStr: string | null | undefined) => {
  if (!dateStr) return 'N/A';
  const date = new Date(dateStr);
  const options: Intl.DateTimeFormatOptions = {
    day: '2-digit',
    month: '2-digit',
    year: 'numeric',    // <-- ajoute l'année
    hour: '2-digit',
    minute: '2-digit',
  };
  return date.toLocaleString('fr-FR', options); // Ex: 09/01/2026 08:30
};
