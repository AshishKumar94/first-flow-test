import React, { ReactElement } from "react";
import { ApolloClient } from "@apollo/client";
import { ApolloProvider, InMemoryCache } from "@apollo/client";

const Provider = ({
  children,
}: {
  children: React.ReactNode;
}): ReactElement => {
  const client = new ApolloClient({
    uri: "http://localhost:3001/api/graphql",
    cache: new InMemoryCache(),
  });

  return <ApolloProvider client={client}>{children}</ApolloProvider>;
};

export default Provider;
