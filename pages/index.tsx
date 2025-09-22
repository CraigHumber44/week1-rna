
import React from "react";
import Header from "@/components/Header";
import MainContent from "@/components/MainContent";
import Counter from "@/components/Counter";

export default function Home() {
  const appName = "Basic React Component";

  const content1 = {
    title: "Title 1: Learning React",
    content: "This section showing the header and main content components displayed on thepage with the correct props."
  };

  const content2 = {
    title: "Title 2: Learning Components",
    content: "Header component displays correctly with JSX"
  };

  return (

    <div style={{padding: 16,}}>
      <Header name={appName} />
      <MainContent title={content1.title} content={content1.content} />
      <MainContent title={content2.title} content={content2.content} />

      <h1>Count Buttons</h1>
      <Counter />

    </div> 

  );
}
