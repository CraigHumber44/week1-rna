


type Content = {
  title: string;
  content: string;
};

export default function MainContent({ title, content }: Content) {
  return (
    <article style={{ marginTop: 16}}>

      <h2>{title}</h2>
      <p>{content}</p>
    </article>
  );
}

      