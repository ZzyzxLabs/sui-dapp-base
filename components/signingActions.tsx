import {
	ConnectButton,
	useCurrentAccount,
	useSignTransaction,
	useSuiClient,
	useSignPersonalMessage,
	useSignAndExecuteTransaction,
} from '@mysten/dapp-kit';
import { Transaction } from '@mysten/sui/transactions';
import { useState } from 'react';

export function SigningActions() {
	const client = useSuiClient();
	const currentAccount = useCurrentAccount();

	// 1. Sign Transaction State & Logic
	const { mutateAsync: signTransaction } = useSignTransaction();
	const [signTxSignature, setSignTxSignature] = useState('');

	const handleSignTransaction = async () => {
		try {
			const { bytes, signature, reportTransactionEffects } = await signTransaction({
				transaction: new Transaction(),
				chain: 'sui:testnet',
			});
            setSignTxSignature(signature);
			console.log('Signed Transaction Bytes:', bytes, 'Signature:', signature);
		} catch (error) {
			console.error(error);
		}
	};

	// 2. Sign Personal Message State & Logic
	const { mutate: signPersonalMessage } = useSignPersonalMessage();
	const [message, setMessage] = useState('hello, World!');
	const [msgSignature, setMsgSignature] = useState('');

	const handleSignPersonalMessage = () => {
		signPersonalMessage(
			{
				message: new TextEncoder().encode(message),
			},
			{
				onSuccess: (result) => setMsgSignature(result.signature),
			},
		);
	};

	// 3. Sign and Execute Transaction State & Logic
	const { mutate: signAndExecuteTransaction } = useSignAndExecuteTransaction({
		execute: async ({ bytes, signature }) =>
			await client.executeTransactionBlock({
				transactionBlock: bytes,
				signature,
				options: {
					// Raw effects are required so the effects can be reported back to the wallet
					showRawEffects: true,
					// Select additional data to return
					showObjectChanges: true,
				},
			}),
	});
	const [digest, setDigest] = useState('');

	const handleSignAndExecuteTransaction = () => {
		signAndExecuteTransaction(
			{
				transaction: new Transaction(),
			},
			{
				onSuccess: (result) => {
					console.log('object changes', result.objectChanges);
					setDigest(result.digest);
				},
			},
		);
	};

	return (
		<div style={{ padding: 20 }}>
			{currentAccount && (
				<>
					{/* 1. Sign Transaction */}
					<div style={{ marginTop: '20px', border: '1px solid #ccc', padding: '10px' }}>
						<h3>1. Sign Transaction (and manually execute)</h3>
						<button onClick={handleSignTransaction}>Sign empty transaction</button>
						<div style={{ wordBreak: 'break-all' }}>Signature: {signTxSignature}</div>
					</div>

					{/* 2. Sign Personal Message */}
					<div style={{ marginTop: '20px', border: '1px solid #ccc', padding: '10px' }}>
						<h3>2. Sign Personal Message</h3>
						<div>
							<label>
								Message:{' '}
								<input
									type="text"
									value={message}
									onChange={(ev) => setMessage(ev.target.value)}
								/>
							</label>
						</div>
						<button onClick={handleSignPersonalMessage}>Sign message</button>
						<div style={{ wordBreak: 'break-all' }}>Signature: {msgSignature}</div>
					</div>

					{/* 3. Sign and Execute Transaction */}
					<div style={{ marginTop: '20px', border: '1px solid #ccc', padding: '10px' }}>
						<h3>3. Sign and Execute Transaction</h3>
						<button onClick={handleSignAndExecuteTransaction}>
							Sign and execute transaction
						</button>
						<div>Digest: {digest}</div>
					</div>
				</>
			)}
		</div>
	);
}