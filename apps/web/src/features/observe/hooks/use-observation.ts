"use client"

import { useQuery } from "@tanstack/react-query"
import { useEffect } from "react"

import { supportedChainId } from "@/lib/chain/chains"
import { eyeState } from "@/lib/eye/eye-state"

import { ObserveRequestError, requestObservation } from "../api/request-observation"

export function observationQueryKey(address: `0x${string}`) {
  return ["observation", supportedChainId, address.toLowerCase()] as const
}

export function useObservation(address: `0x${string}`) {
  const query = useQuery({
    queryKey: observationQueryKey(address),
    queryFn: ({ signal }) => requestObservation(address, signal),
    staleTime: 15_000,
    retry: (count, error) =>
      count < 1 && error instanceof ObserveRequestError && error.code === "RPC_UNAVAILABLE",
  })

  // The Eye mirrors the observation lifecycle: scanning → result | error.
  const { isFetching, isError, isSuccess } = query
  useEffect(() => {
    if (isFetching) eyeState.set("scanning")
    else if (isError) eyeState.set("error")
    else if (isSuccess) eyeState.set("result")
  }, [isFetching, isError, isSuccess])

  useEffect(() => () => eyeState.set("dormant"), [])

  return query
}
