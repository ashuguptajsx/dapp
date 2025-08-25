import { useWallet, useConnection } from "@solana/wallet-adapter-react";


export default function Airdrop() {

    const wallet = useWallet();
    const {connection} = useConnection();

   async function sendAirdrop() {
         const amount = document.getElementById("publicKey").value;
        console.log("Sending airdrop");
            await connection.requestAirdrop(wallet.publicKey, amount*10**9 )
        alert("Airdrop sent");
    }
    
        
    return (
        <div>
            {/* <h1>Wallet Address: {wallet.publicKey?.toString()}</h1> */}
            <h1>Airdrop</h1>
            <input type="text" placeholder="Amount" id="publicKey" />
            <button onClick = {sendAirdrop}>Airdrop</button>
        </div>
    )
}