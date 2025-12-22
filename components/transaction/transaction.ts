import { Transaction } from "@mysten/sui/transactions";
import { packageAd } from "./package";
export function helloTransaction(tx: Transaction){
    tx.moveCall({
        target: packageAd + "::module_name::function_name",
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