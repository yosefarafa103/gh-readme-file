interface Props {
  children: React.ReactNode;
}
const BodyWrapper = ({ children }: Props) => {
  return (
    <section className="min-h-[calc(100vh-40px)] bg-[#e9f5db]">
      {children}
    </section>
  );
};

export default BodyWrapper;
