import {ethers} from "ethers"
import donationAbi from "../DonationApp.json" with { type: "json" };

const contractAddress="0xfb1Bf14198B6b0474Fe22A968D483275Fbb4f78f"
const provider=new ethers.JsonRpcProvider("https://sepolia.infura.io/v3/739bc8d2936d468cb7af19663ce5a038")
const wallet=new ethers.Wallet("c746fce0ca328d45852a6913b9e69fb11d5d15a9b79d4e626f8331eb3ff34b86",provider)
const donationContract=new ethers.Contract(contractAddress,donationAbi,wallet);
export default donationContract;