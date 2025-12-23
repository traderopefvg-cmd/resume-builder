import { useState } from 'react';
import { ethers } from 'ethers';
import { Button } from '../../../components/ui/Button';
import { Loader2, Wallet } from 'lucide-react';
import styles from './CryptoPayment.module.css';

export const CryptoPayment = ({ onSuccess, amount = "0.001" }) => {
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState('');
    const [walletAddress, setWalletAddress] = useState('');

    const connectWallet = async () => {
        setError('');
        if (typeof window.ethereum !== 'undefined') {
            try {
                setLoading(true);
                const accounts = await window.ethereum.request({ method: 'eth_requestAccounts' });
                setWalletAddress(accounts[0]);
                setLoading(false);
            } catch (err) {
                console.error(err);
                setError('Failed to connect wallet');
                setLoading(false);
            }
        } else {
            setError('Please install MetaMask or another Web3 wallet');
        }
    };

    const handlePayment = async () => {
        if (!walletAddress) {
            await connectWallet();
            if (!window.ethereum?.selectedAddress) return;
        }

        setLoading(true);
        setError('');

        try {
            const provider = new ethers.BrowserProvider(window.ethereum);
            const signer = await provider.getSigner();

            // 0.001 ETH is roughly $3 depending on market. 
            // In a real app, fetch conversion.
            const tx = await signer.sendTransaction({
                to: "0x9C567fcFa7EFDb9Af8568916979aFa0e90C39426", // User provided address
                value: ethers.parseEther(amount)
            });

            console.log("Transaction Hash:", tx.hash);

            // Wait for transaction to be mined (optional, or just gate on hash presence for soft check)
            await tx.wait(); // waits for 1 confirmation

            onSuccess();
        } catch (err) {
            console.error(err);
            if (err.code === 'ACTION_REJECTED') {
                setError('Transaction rejected by user');
            } else {
                setError('Payment failed. Please try again or check your balance.');
            }
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className={styles.container}>
            <div className={styles.iconWrapper}>
                <Wallet size={48} className={styles.icon} />
            </div>

            <h3 className={styles.title}>Pay with Crypto</h3>
            <p className={styles.text}>Connect your wallet and pay in ETH</p>

            <div className={styles.amountBox}>
                <span className={styles.ethLabel}>Total:</span>
                <span className={styles.ethValue}>{amount} ETH</span>
            </div>

            {error && <div className={styles.error}>{error}</div>}

            {!walletAddress ? (
                <Button
                    variant="primary"
                    onClick={connectWallet}
                    isLoading={loading}
                    className={styles.payBtn}
                >
                    Connect Wallet
                </Button>
            ) : (
                <div style={{ width: '100%' }}>
                    <p className={styles.walletInfo}>
                        Connected: {walletAddress.slice(0, 6)}...{walletAddress.slice(-4)}
                    </p>
                    <Button
                        variant="primary"
                        onClick={handlePayment}
                        isLoading={loading}
                        className={styles.payBtn}
                    >
                        Pay {amount} ETH
                    </Button>
                </div>
            )}

            <p className={styles.note}>
                Ensure you are on the correct network (Mainnet/Testnet).
            </p>
        </div>
    );
};
