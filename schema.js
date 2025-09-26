export const typeDefs = `#graphql
type Game {
  id:ID!
  title:String!
  platform:[String!]!
}
type Review {
  id:ID!
  rating:Int!
  content:String!
}
type Author {

  id:ID!
  verified:Boolean!
  name:String!
}
type Query{
  reviews:[Review]
  review:(id:ID!):Review
  games:[Game]
  authors:[Author]
}




`;
// datatypes int,float,string,boolean,id
// ! signifies that the field is mandatory
// an array of string is represented by [String]
// we start by template literals and the word #graphql to enable syntax highlighting
// Query is a root type that is used to fetch data from the server is manadatory by appollo server
