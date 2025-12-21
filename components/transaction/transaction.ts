import { Transaction } from "@mysten/sui/transactions";

export function helloTransaction(tx: Transaction){
    tx.moveCall({
        target: "0x2::coin::transfer",
        arguments: [
            tx.object("0xsomething"),
        ],
        typeArguments: [],
    })
    tx.splitCoins
    tx.mergeCoins
    tx.transferObjects
    tx.pure/* use in arguments. */




    return tx
}