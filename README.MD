### 1. fUSD Token Contract (contracts/fUSD.sol)
ERC20 token with name "fluentUSD" and symbol "fUSD"
6 decimals (like USDC)
Access control: Only designated minter can mint/burn tokens
Pausable: Owner can pause/unpause minting operations

### 2. MintBurnWindow Contract (contracts/MintBurnWindow.sol)
DEX-like interface for trading ETH <> fUSD
Fixed ETH price: Currently set to $3000
Mint function: mintWithETH() - Send ETH, receive fUSD
Burn function: redeemForETH() - Send fUSD, receive ETH
Price conversions: Handles 18-decimal ETH to 6-decimal fUSD conversions
Admin controls: Owner can update price, pause operations, emergency withdraw
Future-ready: Commented oracle interface for when you want real price feeds