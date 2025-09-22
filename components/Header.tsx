

type HeaderProps = {
  name: string;
};

export default function Header({ name }: HeaderProps) {
  return (
    <header
      style={{
        border: "1px solid #888",
        borderRadius: 4,
        padding: 17,
        marginBottom: 50,
        textAlign: "center",
      }}
    >
      <h1>Welcome to My React App</h1>
      <p>This is an introductory React app using components and props.</p>
      <p>App name: {name}</p>
    </header>
  );
}