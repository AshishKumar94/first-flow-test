"use client";

import { useQuery, gql } from "@apollo/client";
import ApolloClientProvider from "@/providers/ApolloClientProvider";
import { TodoBox } from "@/components/TodoBox";
import "./globals.css";

type Todo = {
  id: string;
  name: string;
  completed: boolean;
};

const QUERY = gql`
  query ExampleQuery {
    getTodos {
      id
      name
      completed
    }
  }
`;

function Home() {
  const { data, loading, error } = useQuery<{ getTodos: Todo[] }>(QUERY); //eslint-disable-line

  if (loading) {
    return <div>Loading...</div>;
  }

  if (error) {
    return <div>Error: {error.message}</div>;
  }

  return (
    <div className="items-center justify-items-center p-8 pb-20 gap-16 ">
      <TodoBox />
    </div>
  );
}

export default function App() {
  return (
    <ApolloClientProvider>
      <Home />
    </ApolloClientProvider>
  );
}
