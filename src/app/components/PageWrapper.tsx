type Props = {
  children: React.ReactNode;
};

export const PageWrapper = ({ children }: Props) => {
  return (
    <div className="flex ml-auto mr-auto mt-5 max-w-3xl pl-2 pr-2">
      {children}
    </div>
  );
};
