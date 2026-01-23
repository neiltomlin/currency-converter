type Props = {
  children: React.ReactNode;
};

export const PageSection = ({ children }: Props) => {
  return (
    <section
      className={`border border-foreground rounded-md p-4 mt-4 w-full min-w-100%`}
    >
      {children}
    </section>
  );
};
