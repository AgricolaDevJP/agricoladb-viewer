import type * as Types from './generated-schema-types';

import { type GraphQLClient, type RequestOptions } from 'graphql-request';
import gql from 'graphql-tag';
type GraphQLClientRequestHeaders = RequestOptions['requestHeaders'];
/** Internal type. DO NOT USE DIRECTLY. */
type Exact<T extends { [key: string]: unknown }> = { [K in keyof T]: T[K] };
/** Internal type. DO NOT USE DIRECTLY. */
export type Incremental<T> = T | { [P in keyof T]?: P extends ' $fragmentName' | '__typename' ? T[P] : never };
export type GetCardsDetailByRevisionQueryVariables = Exact<{
  revisionKey: string;
}>;


export type GetCardsDetailByRevisionQuery = { cards: { totalCount: number, edges: Array<{ node: { literalID: string, printedID: string | null, playAgricolaCardID: string | null, nameJa: string | null, nameEn: string | null, minPlayersNumber: number | null, prerequisite: string | null, cost: string | null, description: string | null, note: string | null, isOfficialJa: boolean, victoryPoint: number | null, specialVictoryPoint: string | null, hasArrow: boolean, hasBonusPointIcon: boolean, hasNegativeBonusPointIcon: boolean, hasPanIcon: boolean, hasBreadIcon: boolean, hasFarmPlannerIcon: boolean, hasActionsBoosterIcon: boolean, hasPointsProviderIcon: boolean, hasGoodsProviderIcon: boolean, hasFoodProviderIcon: boolean, hasCropProviderIcon: boolean, hasBuildingResourceProviderIcon: boolean, hasLivestockProviderIcon: boolean, hasCutPeatIcon: boolean, hasFellTreesIcon: boolean, hasSlashAndBurnIcon: boolean, hasHiringFareIcon: boolean, deck: { id: string, nameJa: string | null, revision: { key: string } } | null, products: Array<{ id: string, nameJa: string | null, revision: { key: string } }> | null, cardType: { key: string, nameJa: string | null }, cardSpecialColor: { key: string } | null, children: Array<{ literalID: string, printedID: string | null, nameJa: string | null, revision: { id: string, key: string } }> | null, ancestors: Array<{ literalID: string, printedID: string | null, nameJa: string | null, revision: { id: string, key: string } }> | null } | null } | null> | null } };

export type GetCardsListQueryVariables = Exact<{
  where: Types.CardWhereInput;
  after?: unknown;
}>;


export type GetCardsListQuery = { cards: { totalCount: number, edges: Array<{ node: { literalID: string, printedID: string | null, nameJa: string | null, nameEn: string | null, cardType: { key: string }, cardSpecialColor: { key: string } | null, revision: { id: string, key: string } } | null } | null> | null, pageInfo: { hasNextPage: boolean, hasPreviousPage: boolean, endCursor: unknown } } };

export type GetCardsListForPrintQueryVariables = Exact<{
  where: Types.CardWhereInput;
}>;


export type GetCardsListForPrintQuery = { cards: { totalCount: number, edges: Array<{ node: { literalID: string, printedID: string | null, nameJa: string | null, nameEn: string | null, minPlayersNumber: number | null, prerequisite: string | null, cost: string | null, description: string | null, cardType: { key: string }, revision: { id: string, key: string } } | null } | null> | null } };

export type GetDecksAndProductsListQueryVariables = Exact<{ [key: string]: never; }>;


export type GetDecksAndProductsListQuery = { decks: Array<{ id: string, nameJa: string | null, revision: { key: string } }>, products: Array<{ id: string, nameJa: string | null, revision: { key: string } }> };


export const GetCardsDetailByRevisionDocument = gql`
    query GetCardsDetailByRevision($revisionKey: String!) {
  cards(where: {hasRevisionWith: {key: $revisionKey}}) {
    edges {
      node {
        literalID
        printedID
        playAgricolaCardID
        deck {
          id
          nameJa
          revision {
            key
          }
        }
        products {
          id
          nameJa
          revision {
            key
          }
        }
        cardType {
          key
          nameJa
        }
        cardSpecialColor {
          key
        }
        nameJa
        nameEn
        minPlayersNumber
        prerequisite
        cost
        description
        note
        isOfficialJa
        victoryPoint
        specialVictoryPoint
        hasArrow
        hasBonusPointIcon
        hasNegativeBonusPointIcon
        hasPanIcon
        hasBreadIcon
        hasFarmPlannerIcon
        hasActionsBoosterIcon
        hasPointsProviderIcon
        hasGoodsProviderIcon
        hasFoodProviderIcon
        hasCropProviderIcon
        hasBuildingResourceProviderIcon
        hasLivestockProviderIcon
        hasCutPeatIcon
        hasFellTreesIcon
        hasSlashAndBurnIcon
        hasHiringFareIcon
        children {
          revision {
            id
            key
          }
          literalID
          printedID
          nameJa
        }
        ancestors {
          revision {
            id
            key
          }
          literalID
          printedID
          nameJa
        }
      }
    }
    totalCount
  }
}
    `;
export const GetCardsListDocument = gql`
    query GetCardsList($where: CardWhereInput!, $after: Cursor) {
  cards(where: $where, first: 50, after: $after) {
    edges {
      node {
        literalID
        printedID
        cardType {
          key
        }
        cardSpecialColor {
          key
        }
        revision {
          id
          key
        }
        nameJa
        nameEn
      }
    }
    pageInfo {
      hasNextPage
      hasPreviousPage
      endCursor
    }
    totalCount
  }
}
    `;
export const GetCardsListForPrintDocument = gql`
    query GetCardsListForPrint($where: CardWhereInput!) {
  cards(where: $where) {
    edges {
      node {
        literalID
        printedID
        cardType {
          key
        }
        revision {
          id
          key
        }
        nameJa
        nameEn
        minPlayersNumber
        prerequisite
        cost
        description
      }
    }
    totalCount
  }
}
    `;
export const GetDecksAndProductsListDocument = gql`
    query GetDecksAndProductsList {
  decks {
    id
    nameJa
    revision {
      key
    }
  }
  products {
    id
    nameJa
    revision {
      key
    }
  }
}
    `;

export type SdkFunctionWrapper = <T>(action: (requestHeaders?:Record<string, string>) => Promise<T>, operationName: string, operationType?: string, variables?: any) => Promise<T>;


const defaultWrapper: SdkFunctionWrapper = (action, _operationName, _operationType, _variables) => action();

export function getSdk(client: GraphQLClient, withWrapper: SdkFunctionWrapper = defaultWrapper) {
  return {
    GetCardsDetailByRevision(variables: GetCardsDetailByRevisionQueryVariables, requestHeaders?: GraphQLClientRequestHeaders, signal?: RequestInit['signal']): Promise<GetCardsDetailByRevisionQuery> {
      return withWrapper((wrappedRequestHeaders) => client.request<GetCardsDetailByRevisionQuery>({ document: GetCardsDetailByRevisionDocument, variables, requestHeaders: { ...requestHeaders, ...wrappedRequestHeaders }, signal }), 'GetCardsDetailByRevision', 'query', variables);
    },
    GetCardsList(variables: GetCardsListQueryVariables, requestHeaders?: GraphQLClientRequestHeaders, signal?: RequestInit['signal']): Promise<GetCardsListQuery> {
      return withWrapper((wrappedRequestHeaders) => client.request<GetCardsListQuery>({ document: GetCardsListDocument, variables, requestHeaders: { ...requestHeaders, ...wrappedRequestHeaders }, signal }), 'GetCardsList', 'query', variables);
    },
    GetCardsListForPrint(variables: GetCardsListForPrintQueryVariables, requestHeaders?: GraphQLClientRequestHeaders, signal?: RequestInit['signal']): Promise<GetCardsListForPrintQuery> {
      return withWrapper((wrappedRequestHeaders) => client.request<GetCardsListForPrintQuery>({ document: GetCardsListForPrintDocument, variables, requestHeaders: { ...requestHeaders, ...wrappedRequestHeaders }, signal }), 'GetCardsListForPrint', 'query', variables);
    },
    GetDecksAndProductsList(variables?: GetDecksAndProductsListQueryVariables, requestHeaders?: GraphQLClientRequestHeaders, signal?: RequestInit['signal']): Promise<GetDecksAndProductsListQuery> {
      return withWrapper((wrappedRequestHeaders) => client.request<GetDecksAndProductsListQuery>({ document: GetDecksAndProductsListDocument, variables, requestHeaders: { ...requestHeaders, ...wrappedRequestHeaders }, signal }), 'GetDecksAndProductsList', 'query', variables);
    }
  };
}
export type Sdk = ReturnType<typeof getSdk>;