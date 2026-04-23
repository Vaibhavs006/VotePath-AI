type EducationNoteProps = {
  className?: string;
};

export function EducationNote({ className }: EducationNoteProps) {
  return (
    <p className={className ?? ""}>
      Rules vary by jurisdiction; always check your official election authority for exact
      requirements and deadlines.
    </p>
  );
}
