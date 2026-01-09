'use client'

import { getTodoProgram, getTodoProgramId } from '@project/anchor'
import { useConnection } from '@solana/wallet-adapter-react'
import { Cluster, Keypair, PublicKey, TransactionSignature } from '@solana/web3.js'
import { useMutation, useQuery } from '@tanstack/react-query'
import { useMemo } from 'react'
import { useCluster } from '../cluster/cluster-data-access'
import { useAnchorProvider } from '../solana/solana-provider'
import { useTransactionToast } from '../use-transaction-toast'
import { toast } from 'sonner'


interface CreateTodo{
  title: string
}
interface UpdateTodo{
  title: string
  is_done: boolean
}

export function useTodoProgram() {
  const { connection } = useConnection()
  const { cluster } = useCluster()
  const transactionToast = useTransactionToast()
  const provider = useAnchorProvider()
  const programId = useMemo(() => getTodoProgramId(cluster.network as Cluster), [cluster])
  const program = useMemo(() => getTodoProgram(provider, programId), [provider, programId])

  const accounts = useQuery({
    queryKey: ['counter', 'all', { cluster }],
    queryFn: () => program.account.todo.all(),
  })

  const getProgramAccount = useQuery({
    queryKey: ['get-program-account', { cluster }],
    queryFn: () => connection.getParsedAccountInfo(programId),
  })

  const createTodo = useMutation<string, Error, CreateTodo>({
    mutationKey: ['create-todo', { cluster }],
    mutationFn: async ({ title }: CreateTodo) =>
      await program.methods.createTodo(title).rpc(),
    onSuccess: async (signature) => {
      transactionToast(signature)
      await accounts.refetch()
    },
    onError: (error) => {
      toast.error(`Transaction failed! ${error}`)
    },
  })

  return {
    program,
    programId,
    accounts,
    createTodo
  }
}

export function useTodoProgramAccount({ account }: { account: PublicKey }) {
  const { cluster } = useCluster()
  const transactionToast = useTransactionToast()
  const { program, accounts } = useTodoProgram()

  const accountQuery = useQuery({
    queryKey: ['counter', 'fetch', { cluster, account }],
    queryFn: () => program.account.todo.fetch(account),
  })

  const updateTodo = useMutation<string, Error, UpdateTodo>({
    mutationKey: ['update-todo', { cluster }],
    mutationFn: async ({ title, is_done }: UpdateTodo) =>
      await program.methods.updateTodo(title, is_done).rpc(),
    onSuccess: async (signature) => {
      transactionToast(signature)
      await accounts.refetch()
    },
    onError: (error) => {
      toast.error(`Transaction failed! ${error}`)
    },
  })

  const deleteTodo = useMutation<string, Error, UpdateTodo>({
    mutationKey: ['delete-todo', { cluster }],
    mutationFn: async ({ title }: UpdateTodo) =>
      await program.methods.deleteTodo(title).rpc(),
    onSuccess: async (signature) => {
      transactionToast(signature)
      await accounts.refetch()
    },
    onError: (error) => {
      toast.error(`Transaction failed! ${error}`)
    },
  })  
  return {
    accountQuery,
    updateTodo,
    deleteTodo
  }
}
