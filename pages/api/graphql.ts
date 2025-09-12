import { ApolloServer } from "@apollo/server";
import { startServerAndCreateNextHandler } from "@as-integrations/next";
import { gql } from "graphql-tag";
// import cors from "cors";

const typeDefs = gql`
  type Todo {
    id: ID!
    name: String!
    completed: Boolean!
  }
  type Query {
    getTodos: [Todo]
  }
`;

// const corsOptions = {
//   origin: "https://localhost:3001/api/graphql",
//   credentials: true,
// };

const server = new ApolloServer({
  resolvers: {
    Query: {
      getTodos: () => [
        { id: 1, name: "First Todo", completed: false },
        { id: 2, name: "Second Todo", completed: false },
      ],
    },
  },
  typeDefs,
});

const handler = startServerAndCreateNextHandler(server);

export { handler as GET, handler as POST };

export default handler;
